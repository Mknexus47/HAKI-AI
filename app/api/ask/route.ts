// POST /api/ask — RAG-powered legal-information answers (server-side).
//
// Body: {
//   question: string,
//   lang?: "en" | "sw",
//   history?: Array<{ role: "user" | "assistant", text: string }>,
//   conversationId?: string | null,
// }
// Response: {
//   answer: string,
//   engine: "rag" | "extractive" | "template",
//   reason?: "greeting" | "out-of-scope" | "no-key" | "no-evidence" | "llm-failed",
//   sources: RagSource[],
//   followUps: string[],
//   citationsVerified: boolean,
//   grounded: boolean,
//   conversationId: string | null,
// }
//
// Flow: validate → greeting/scope gates → retrieval from the merged Kenyan
// legal knowledge repository → Gemini structured grounded answer (JSON answer +
// follow-ups) → citation verification → optional persistence for signed-in
// users. Serious/high-risk questions still receive grounded general information
// plus a deterministic advocate/emergency referral. Any failure falls back to
// an extractive answer built only from retrieved sources, or deterministic
// templates in lib/chat.ts, so the endpoint always works.

import {
  getAdvocateReferral,
  getAnswer,
  isGreetingText,
  isHighRiskQuestion,
} from "@/lib/chat"
import {
  buildExtractiveFallback,
  generateGroundedAnswer,
  isRagConfigured,
  retrieveForQuestion,
  sanitizeHistory,
  toRagSources,
  verifyAnswerCitations,
  type RagHistoryMessage,
  type RagSource,
} from "@/lib/rag"
import { isLikelyLegalQuestion } from "@/lib/kb/search"
import { saveExchangeForCurrentUser } from "@/lib/conversations"
import { clientIp, rateLimit } from "@/lib/rate-limit"
import type { Language } from "@/lib/i18n"

interface AskBody {
  question?: string
  lang?: string
  history?: unknown
  conversationId?: string | null
}

interface AskPayload {
  answer: string
  engine: "rag" | "extractive" | "template"
  reason?: string
  sources: RagSource[]
  followUps: string[]
  citationsVerified: boolean
  grounded: boolean
}

function templatePayload(
  question: string,
  lang: Language,
  reason: string,
): AskPayload {
  const message = getAnswer(question, lang)
  return {
    answer: message.text,
    engine: "template",
    reason,
    sources: [],
    followUps: [],
    citationsVerified: true,
    grounded: false,
  }
}

async function finalize(
  question: string,
  lang: Language,
  payload: AskPayload,
  conversationId: string | null,
  highRisk = false,
): Promise<Response> {
  const finalPayload: AskPayload =
    highRisk && payload.engine !== "template"
      ? {
          ...payload,
          answer: `${payload.answer}\n\n${getAdvocateReferral(lang)}`,
        }
      : payload
  let savedConversationId: string | null = null
  const skipPersist =
    finalPayload.engine === "template" &&
    (finalPayload.reason === "greeting" || finalPayload.reason === "out-of-scope")
  if (!skipPersist) {
    const result = await saveExchangeForCurrentUser({
      conversationId,
      question,
      lang,
      answer: finalPayload.answer,
      sources: finalPayload.sources,
      meta: {
        engine: finalPayload.engine,
        reason: finalPayload.reason,
        followUps: finalPayload.followUps,
        citationsVerified: finalPayload.citationsVerified,
        grounded: finalPayload.grounded,
        highRisk,
      },
    })
    if (result.saved) savedConversationId = result.conversationId
  }
  return Response.json({
    answer: finalPayload.answer,
    engine: finalPayload.engine,
    ...(finalPayload.reason ? { reason: finalPayload.reason } : {}),
    sources: finalPayload.sources,
    followUps: finalPayload.followUps,
    citationsVerified: finalPayload.citationsVerified,
    grounded: finalPayload.grounded,
    conversationId: savedConversationId,
  })
}

export async function POST(request: Request) {
  let body: AskBody
  try {
    body = (await request.json()) as AskBody
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 })
  }

  const question = (body.question ?? "").trim()
  if (!question) {
    return Response.json({ error: "question is required." }, { status: 400 })
  }
  if (question.length > 2000) {
    return Response.json(
      { error: "question is too long (max 2000 characters)." },
      { status: 400 },
    )
  }
  // Server-side abuse guard (the client-side moderation rate limit is
  // bypassable by calling this endpoint directly). 15 requests/minute/IP.
  if (!rateLimit(`ask:${clientIp(request)}`, 15)) {
    return Response.json(
      { error: "Too many requests — wait a minute and try again." },
      { status: 429 },
    )
  }
  const lang: Language = body.lang === "sw" ? "sw" : "en"
  const history: RagHistoryMessage[] = sanitizeHistory(body.history)
  const conversationId =
    typeof body.conversationId === "string" && body.conversationId.trim()
      ? body.conversationId.trim().slice(0, 64)
      : null

  const highRisk = isHighRiskQuestion(question)

  // Deterministic gates for small talk and non-legal questions.
  if (isGreetingText(question)) {
    return finalize(
      question,
      lang,
      templatePayload(question, lang, "greeting"),
      conversationId,
      highRisk,
    )
  }
  if (!isLikelyLegalQuestion(question)) {
    return finalize(
      question,
      lang,
      templatePayload(question, lang, "out-of-scope"),
      conversationId,
      highRisk,
    )
  }

  const hits = retrieveForQuestion(question, 5)
  if (hits.length === 0) {
    return finalize(
      question,
      lang,
      templatePayload(question, lang, "no-evidence"),
      conversationId,
      highRisk,
    )
  }

  const sources = toRagSources(hits)

  if (!isRagConfigured()) {
    const answer = buildExtractiveFallback(question, lang, hits)
    const verification = verifyAnswerCitations(answer, hits)
    return finalize(
      question,
      lang,
      {
        answer,
        engine: "extractive",
        reason: "no-key",
        sources,
        followUps: [],
        citationsVerified: verification.verified,
        grounded: true,
      },
      conversationId,
      highRisk,
    )
  }

  const generated = await generateGroundedAnswer(question, lang, hits, history)
  if (!generated) {
    const answer = buildExtractiveFallback(question, lang, hits)
    const verification = verifyAnswerCitations(answer, hits)
    return finalize(
      question,
      lang,
      {
        answer,
        engine: "extractive",
        reason: "llm-failed",
        sources,
        followUps: [],
        citationsVerified: verification.verified,
        grounded: true,
      },
      conversationId,
      highRisk,
    )
  }

  const verification = verifyAnswerCitations(generated.answer, hits)
  return finalize(
    question,
    lang,
    {
      answer: generated.answer,
      engine: "rag",
      sources,
      followUps: generated.followUps,
      citationsVerified: verification.verified,
      grounded: true,
    },
    conversationId,
    highRisk,
  )
}
