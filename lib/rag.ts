// Retrieval-Augmented Generation for HAKI AI's Ask assistant (server-side).
//
// Pipeline: question → scope gate (lib/kb/search.ts + deterministic gates) →
// retrieval over the merged Kenyan knowledge repository (lib/kb/search.ts) →
// Gemini generates a structured answer using ONLY the retrieved sources as
// legal authority → citation verification checks every legal-looking claim
// against those sources → sources returned for verification on Kenya Law.
//
// Safety rules:
// - Sources shown to the user come from retrieval, never from model output.
// - The model is told to cite as [Source N] and never invent sections,
//   articles, case names, quotations, deadlines or URLs.
// - Structured output is parsed defensively; plain-text fallbacks work.
// - If GEMINI_API_KEY is missing or the call fails, the caller falls back to
//   deterministic templates or buildExtractiveFallback() — the feature never breaks.
// - Answers are general legal information, never legal advice; the UI
//   disclaimer remains visible regardless of engine used.

import {
  searchKnowledge,
  type KnowledgeSearchHit,
} from "@/lib/kb/search"
import {
  CITATION_PATTERNS,
  QUOTATION_PATTERN,
} from "@/lib/legal-generation"
import type { Language } from "@/lib/i18n"

export interface RagSource {
  title: string
  citation: string
  section: string
  heading: string
  summary: string
  url: string
  status?: string
  kind?: string
  sourceType?: string
  verificationStatus?: string
  citationAllowed?: boolean
  topicIds?: string[]
}

export interface RagResult {
  answer: string
  sources: RagSource[]
  followUps?: string[]
  citationsVerified?: boolean
  grounded?: boolean
}

export interface RagHistoryMessage {
  role: "user" | "assistant"
  text: string
}

export interface GroundedAnswer {
  answer: string
  followUps: string[]
}

export interface CitationVerification {
  verified: boolean
  markers: number[]
  invalidMarkers: number[]
  unsupportedCitations: string[]
}

const DISCLAIMER: Record<Language, string> = {
  en: "This is general legal information, not legal advice.",
  sw: "Hii ni taarifa za kisheria za jumla, si ushauri wa kisheria.",
}

const SYSTEM_INSTRUCTION: Record<Language, string> = {
  en:
    "You are HAKI AI, a Kenyan legal INFORMATION assistant. You give general legal information only — never legal advice, never a lawyer-client relationship. " +
    "You cover all major areas of Kenyan law, including constitutional, criminal, civil, family, children, employment, land, business, tax, banking, insurance, intellectual property, data protection, environment, immigration, education, health, elections, public finance and procurement, and alternative dispute resolution. " +
    "Answer ONLY using the VERIFIED SOURCES provided in the user message for statements about the law. Every section, article, Act, deadline or authority you mention must appear in those sources. Cite supporting sources as [Source 1], [Source 2], etc. " +
    "The sources contain descriptive summaries and guides, not full statutory text — never present anything as a verbatim quotation. " +
    "If the sources do not cover part of the question, say plainly what you could not verify and direct the user to a licensed advocate of the High Court of Kenya or the National Legal Aid Service. " +
    "Never invent sections, articles, case names, quotations, deadlines or URLs. Never assume facts the user did not state. " +
    "Use the conversation history only to understand context and follow-up references; it is never a source of law. " +
    "If a source status is repealed, historical or amended, point that out where relevant. For urgent safety or risk to life, tell the user to contact emergency services (999, 112 or 911) or a qualified advocate immediately. " +
    "Answer in plain language in the same language as the user (English or Swahili), in no more than about 220 words, without markdown formatting. " +
    "End the answer with the exact sentence: \"" +
    DISCLAIMER.en +
    "\" " +
    "Return STRICT JSON only, with this shape: {\"answer\": \"...\", \"followUps\": [\"...\", \"...\"]}. " +
    "Provide 2 or 3 short, useful follow-up questions in the same language that relate to the user's situation; do not include facts the user did not provide.",
  sw:
    "Wewe ni HAKI AI, msaidizi wa taarifa za KISHERIA wa Kenya. Unatoa taarifa za kisheria za ujumla tu — kamwe si ushauri wa kisheria, wala uhusiano wa wakili na mteja. " +
    "Unashughulikia maeneo yote makuu ya sheria za Kenya, ikiwemo katiba, jinai, madai, familia, watoto, ajira, ardhi, biashara, kodi, benki, bima, haki miliki, ulinzi wa data, mazingira, uhamiaji, elimu, afya, uchaguzi, fedha na ununuzi wa umma, na utatuzi wa migogoro kwa njia mbadala. " +
    "Jibu KWA KUTUMIA tu VYANZO VILIVYOTHIBITISHWA vilivyotolewa kwenye ujumbe wa mtumiaji kwa kauli kuhusu sheria. Kila sehemu, ibara, sheria, muda au mamlaka utakayotaja lazima ionekane kwenye vyanzo hivyo. Taja vyanzo kama [Source 1], [Source 2], n.k. " +
    "Vyanzo vina muhtasari wa maelezo na miongozo, si maandishi kamili ya sheria — usiwasilishe kitu kama nukuu halisi. " +
    "Kama vyanzo havijibu sehemu ya swali, sema wazi usichoweza kuthibitisha na mwelekeze mtumiaji kwa Advocate wa Mahakama Kuu ya Kenya aliyeidhinishwa au Huduma ya Kitaifa ya Msaada wa Kisheria. " +
    "Usitengeneze sehemu za sheria, ibara, majina ya kesi, nukuu, muda wa mwisho au anwani za mtandao. Usidhani ukweli ambao mtumiaji hakusema. " +
    "Tumia historia ya mazungumzo kwa muktadha na maswali ya ufuatiliaji tu; si chanzo cha sheria. " +
    "Kama hali ya chanzo ni iliyofutwa, ya kihistoria au iliyorekebishwa, eleza inapohusika. Kwa hatari ya haraka au maisha, mwambie mtumiaji awasiliane na huduma za dharura (999, 112 au 911) au wakili aliyehitimu mara moja. " +
    "Jibu kwa lugha rahisi kwa lugha ya mtumiaji (Kiingereza au Kiswahili), ndani ya maneno takribani 220, bila muundo wa markdown. " +
    "Maliza jibu kwa sentensi kamili: \"" +
    DISCLAIMER.sw +
    "\" " +
    "Rudisha JSON HALISI tu yenye muundo huu: {\"answer\": \"...\", \"followUps\": [\"...\", \"...\"]}. " +
    "Toa maswali 2 au 3 mafupi ya ufuatiliaji katika lugha hiyo hiyo yanayohusiana na hali ya mtumiaji; usiweke ukweli ambao mtumiaji hakutoa.",
}

function sanitizeText(text: unknown, maxLength = 2000): string {
  if (typeof text !== "string") return ""
  return text.replace(/\s+/g, " ").trim().slice(0, maxLength)
}

export function sanitizeHistory(raw: unknown): RagHistoryMessage[] {
  if (!Array.isArray(raw)) return []
  const cleaned: RagHistoryMessage[] = []
  for (const item of raw) {
    if (!item || typeof item !== "object") continue
    const record = item as { role?: unknown; text?: unknown; content?: unknown }
    const role = record.role === "assistant" ? "assistant" : record.role === "user" ? "user" : null
    if (!role) continue
    const text = sanitizeText(record.text ?? record.content)
    if (!text) continue
    cleaned.push({ role, text })
  }
  return cleaned.slice(-8)
}

export function toRagSources(hits: KnowledgeSearchHit[]): RagSource[] {
  return hits.map((hit) => ({
    title: hit.entry.title,
    citation: hit.entry.citation,
    section: hit.entry.section,
    heading: hit.entry.heading,
    summary: hit.entry.text,
    url: hit.entry.url,
    status: hit.entry.status,
    kind: hit.entry.kind,
    sourceType: hit.entry.sourceType,
    verificationStatus: hit.entry.verificationStatus,
    citationAllowed: hit.entry.citationAllowed,
    topicIds: hit.entry.topicIds,
  }))
}

function buildSourceBlocks(hits: KnowledgeSearchHit[]): string {
  return hits
    .map(
      (hit, index) =>
        `[SOURCE ${index + 1}] ${hit.entry.title} (${hit.entry.citation}), ` +
        `${hit.entry.section} — ${hit.entry.heading}\n` +
        `Kind: ${hit.entry.kind}; status: ${hit.entry.status}; verification: ${hit.entry.verificationStatus}\n` +
        `Summary (not a quotation): ${hit.entry.text}\n` +
        `Confirm on Kenya Law/official source: ${hit.entry.url || "official publisher page"}`,
    )
    .join("\n\n")
}

function getApiKey(): string | null {
  return process.env.GEMINI_API_KEY?.trim() || null
}

export function isRagConfigured(): boolean {
  return getApiKey() !== null
}

function parseGroundedJson(text: string): GroundedAnswer | null {
  let cleaned = text.trim()
  cleaned = cleaned
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim()
  const tryParse = (candidate: string): GroundedAnswer | null => {
    try {
      const parsed = JSON.parse(candidate) as { answer?: unknown; followUps?: unknown }
      const answer = typeof parsed.answer === "string" ? parsed.answer.trim() : ""
      if (!answer) return null
      const followUps = Array.isArray(parsed.followUps)
        ? parsed.followUps
            .filter((item): item is string => typeof item === "string")
            .map((item) => item.trim())
            .filter(Boolean)
            .slice(0, 3)
        : []
      return { answer, followUps }
    } catch {
      return null
    }
  }
  const direct = tryParse(cleaned)
  if (direct) return direct
  const start = cleaned.indexOf("{")
  const end = cleaned.lastIndexOf("}")
  if (start !== -1 && end > start) {
    const nested = tryParse(cleaned.slice(start, end + 1))
    if (nested) return nested
  }
  if (cleaned) return { answer: cleaned, followUps: [] }
  return null
}

function ensureDisclaimer(answer: string, lang: Language): string {
  const disclaimer = DISCLAIMER[lang]
  if (answer.toLowerCase().includes(disclaimer.toLowerCase())) return answer
  return `${answer}\n\n${disclaimer}`
}

/**
 * Call Google Gemini (generateContent REST API — no SDK dependency).
 * Returns the structured answer, or null on any failure so the caller can
 * fall back to buildExtractiveFallback() or deterministic templates.
 */
export async function generateGroundedAnswer(
  question: string,
  lang: Language,
  hits: KnowledgeSearchHit[],
  history: RagHistoryMessage[] = [],
  signal?: AbortSignal,
): Promise<GroundedAnswer | null> {
  const apiKey = getApiKey()
  if (!apiKey || hits.length === 0) return null

  const primaryModel = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash"
  // Model availability on the free tier changes without notice (some models
  // answer with 404 or stall), so a single fast fallback keeps the demo
  // resilient before giving up and returning null.
  const models = [primaryModel, "gemini-3.1-flash-lite"]
  const safeHistory = sanitizeHistory(history).slice(-6)

  const historyBlock = safeHistory.length
    ? "CONVERSATION CONTEXT (for continuity only — never a source of law):\n" +
      safeHistory
        .map((message) => `${message.role === "user" ? "User" : "HAKI AI"}: ${message.text}`)
        .join("\n") +
      "\n\n"
    : ""

  const userMessage =
    "VERIFIED SOURCES (the only legal authorities you may rely on):\n\n" +
    buildSourceBlocks(hits) +
    "\n\n" +
    historyBlock +
    "---\nCURRENT USER QUESTION: " +
    question.trim()

  const contents = [
    ...safeHistory.map((message) => ({
      role: message.role === "user" ? "user" : "model",
      parts: [{ text: message.text }],
    })),
    { role: "user", parts: [{ text: userMessage }] },
  ]

  for (const model of models) {
    const endpoint =
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent` +
      `?key=${encodeURIComponent(apiKey)}`
    try {
      const timeout =
        typeof AbortSignal.timeout === "function"
          ? AbortSignal.timeout(45_000)
          : undefined
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: signal ?? timeout,
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SYSTEM_INSTRUCTION[lang] }],
          },
          contents,
          generationConfig: {
            temperature: 0.15,
            maxOutputTokens: 2048,
            // Gemini 3.x spends output budget on internal "thinking", which
            // truncated visible answers at 700 tokens — disable it so the
            // whole JSON answer lands in the response.
            thinkingConfig: { thinkingBudget: 0 },
          },
        }),
      })
      if (!response.ok) {
        // Log status only — never log the endpoint (it carries the API key).
        console.warn(
          `[haki-rag] Gemini model ${model} failed with HTTP ${response.status}.`,
        )
        continue
      }
      const data = (await response.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>
      }
      const parts = data.candidates?.[0]?.content?.parts ?? []
      const text = parts.map((part) => part.text ?? "").join("").trim()
      if (!text) continue
      const parsed = parseGroundedJson(text)
      if (parsed) {
        return { ...parsed, answer: ensureDisclaimer(parsed.answer, lang) }
      }
    } catch (error) {
      // Log the error name only — messages may echo the URL (and the key).
      console.warn(
        `[haki-rag] Gemini model ${model} error:`,
        error instanceof Error ? error.name : "unknown",
      )
    }
  }

  return null
}

/** Backwards-compatible wrapper returning only the answer text. */
export async function generateWithGemini(
  question: string,
  lang: Language,
  hits: KnowledgeSearchHit[],
  signal?: AbortSignal,
): Promise<string | null> {
  const result = await generateGroundedAnswer(question, lang, hits, [], signal)
  return result?.answer ?? null
}

function normalizeForMatch(text: string): string {
  return text.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim()
}

function citationSupported(rawSpan: string, hits: KnowledgeSearchHit[]): boolean {
  const span = normalizeForMatch(rawSpan).replace(/[.,;:)\]]+$/g, "")
  if (!span) return true
  if (/eklr|republic\s+v\b|\s+v(?:s|\.)?\s+[a-z]/.test(span)) return false
  for (const hit of hits) {
    const corpus = normalizeForMatch(
      `${hit.entry.title} ${hit.entry.citation} ${hit.entry.section} ${hit.entry.heading} ${hit.entry.text}`,
    )
    if (corpus.includes(span)) return true
    const numbers = span.match(/\d+/g) ?? []
    const words = span.split(/\s+/).filter((word) => word.length > 3)
    if (numbers.length > 0) {
      const allNumbers = numbers.every((number) =>
        new RegExp(`(^|\\D)${number}(\\D|$)`).test(corpus),
      )
      const nameWordsMatch =
        words.length === 0 ||
        words.every((word) =>
          ` ${corpus} `.includes(` ${word.replace(/[^a-z0-9]/g, "")}`) ||
          corpus.includes(word.replace(/[^a-z0-9]/g, "")),
        )
      if (allNumbers && nameWordsMatch) return true
    } else if (words.some((word) => corpus.includes(word))) {
      return true
    }
  }
  return false
}

export function verifyAnswerCitations(
  answer: string,
  hits: KnowledgeSearchHit[],
): CitationVerification {
  const markers: number[] = []
  const invalidMarkers: number[] = []
  const markerPattern = /\[Source\s+(\d+)\]/gi
  let markerMatch: RegExpExecArray | null
  while ((markerMatch = markerPattern.exec(answer)) !== null) {
    const index = Number(markerMatch[1])
    markers.push(index)
    if (!Number.isInteger(index) || index < 1 || index > hits.length) {
      invalidMarkers.push(index)
    }
  }

  const unsupportedCitations: string[] = []
  const seen = new Set<string>()
  for (const pattern of CITATION_PATTERNS) {
    const regex = new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`)
    let match: RegExpExecArray | null
    while ((match = regex.exec(answer)) !== null) {
      const span = match[0].trim()
      if (!span || seen.has(span.toLowerCase())) continue
      seen.add(span.toLowerCase())
      if (!citationSupported(span, hits)) unsupportedCitations.push(span)
    }
  }
  const quoteRegex = new RegExp(
    QUOTATION_PATTERN.source,
    QUOTATION_PATTERN.flags.includes("g") ? QUOTATION_PATTERN.flags : `${QUOTATION_PATTERN.flags}g`,
  )
  let quoteMatch: RegExpExecArray | null
  while ((quoteMatch = quoteRegex.exec(answer)) !== null) {
    const span = quoteMatch[0].trim()
    if (!span || seen.has(span.toLowerCase())) continue
    seen.add(span.toLowerCase())
    const inner = normalizeForMatch(span.replace(/^"|"$/g, ""))
    const supported = inner.length > 12 && hits.some((hit) =>
      normalizeForMatch(`${hit.entry.title} ${hit.entry.heading} ${hit.entry.text}`).includes(inner),
    )
    if (!supported) unsupportedCitations.push(span.slice(0, 120))
  }

  return {
    verified: invalidMarkers.length === 0 && unsupportedCitations.length === 0,
    markers,
    invalidMarkers,
    unsupportedCitations,
  }
}

export function buildExtractiveFallback(
  question: string,
  lang: Language,
  hits: KnowledgeSearchHit[],
): string {
  const selected = hits
    .filter((hit) => hit.entry.kind === "provision" || hit.entry.citationAllowed)
    .slice(0, 3)
  const chosen = selected.length > 0 ? selected : hits.slice(0, 3)
  if (chosen.length === 0) return DISCLAIMER[lang]

  const header =
    lang === "sw"
      ? `Hapa kuna taarifa za jumla za kisheria kutoka vyanzo vya Kenya vilivyopatikana kuhusu swali lako:`
      : `Here is general legal information from the Kenyan sources retrieved for your question:`
  const lines = chosen.map((hit, index) => {
    const entry = hit.entry
    const sourceNumber = hits.indexOf(hit) + 1
    const summary =
      entry.text.length > 320 ? `${entry.text.slice(0, 319).trimEnd()}…` : entry.text
    const label = entry.section ? `${entry.heading} (${entry.section})` : entry.heading
    const urlNote = entry.url ? ` ${entry.url}` : ""
    return `${index + 1}. ${label} — ${entry.title}: ${summary}${urlNote} [Source ${sourceNumber}]`
  })
  const footer =
    lang === "sw"
      ? `Thibitisha maandishi ya sasa kwenye Kenya Law na shauriana na wakili aliyeidhinishwa kwa ushauri wa hali yako.\n\n${DISCLAIMER.sw}`
      : `Verify the current text on Kenya Law and consult a licensed advocate for advice on your situation.\n\n${DISCLAIMER.en}`
  return `${header}\n\n${lines.join("\n\n")}\n\n${footer}`
}

/** Retrieve knowledge entries relevant to a free-text chat question. */
export function retrieveForQuestion(
  question: string,
  topK = 5,
): KnowledgeSearchHit[] {
  const hits = searchKnowledge(question, { topK })
  return hits.filter(
    (hit) =>
      hit.entry.verificationStatus !== "withdrawn" &&
      hit.entry.verificationStatus !== "superseded" &&
      hit.entry.status !== "repealed",
  )
}
