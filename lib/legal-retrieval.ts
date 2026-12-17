// Retrieval pipeline for source-grounded generation (RAG over the verified
// repository in lib/legal-sources.ts).
//
// Pipeline steps (per spec):
//  1. Identify the requested document type and relevant legal issues.
//  2. Determine which Kenyan laws and provisions apply.
//  3. Search the verified repository using keyword AND semantic retrieval.
//  4. Retrieve the provision record with its surrounding context.
//  5. Verify the source is authoritative and applicable to the relevant date.
//
// Hard rule: semantic similarity alone is NEVER treated as proof of legal
// applicability. A provision becomes evidence only when it (a) allowlists
// the requested document type, (b) shares at least one keyword/phrase hit
// with the request, and (c) passes the authority/date verification gate.
// Semantic-only candidates are reported separately and never cited.

import type { LegalProvision, LegalSource } from "@/lib/legal-sources"
import {
  ALL_PROVISIONS,
  getAnySourceById,
  getProvisionTopicIds,
  getSourceStatus,
} from "@/lib/kb/repository"
import { TOPIC_BY_ID } from "@/lib/kb/taxonomy"

// New platform document types map onto the original provision allowlists
// (aliases) and/or onto the broader topic taxonomy so source-grounded
// generation works for every supported document without weakening the
// authority gate for the original 10 document types.
export const DOC_TYPE_ALIASES: Record<string, string[]> = {
  "lease-agreement": ["tenancy-agreement"],
  "notice-of-termination": ["tenancy-agreement", "employment-contract"],
  "deposit-refund-notice": ["tenancy-agreement"],
  "consumer-complaint-letter": ["complaint-letter", "refund-letter"],
  "debt-recovery-letter": ["demand-letter"],
  "legal-notice": ["demand-letter"],
  "statutory-declaration": ["affidavit"],
  "business-contract": ["service-agreement"],
  "partnership-agreement": ["service-agreement"],
  "non-disclosure-agreement": ["service-agreement"],
  "child-maintenance-application": [],
  "divorce-document-draft": [],
  "succession-document-draft": [],
  "data-protection-complaint": [],
}

export const DOC_TYPE_TOPICS: Record<string, string[]> = {
  "lease-agreement": ["land-property", "civil-law", "contract-law"],
  "notice-of-termination": ["land-property", "employment-labour", "contract-law"],
  "deposit-refund-notice": ["land-property", "consumer-protection", "contract-law"],
  "consumer-complaint-letter": ["consumer-protection"],
  "debt-recovery-letter": ["contract-law", "civil-law", "banking-finance"],
  "legal-notice": ["civil-law", "contract-law"],
  "statutory-declaration": ["civil-law", "business-corporate"],
  "business-contract": ["contract-law", "business-corporate"],
  "partnership-agreement": ["business-corporate", "contract-law"],
  "non-disclosure-agreement": ["contract-law", "business-corporate", "intellectual-property", "cyber-data"],
  "child-maintenance-application": ["family-law", "children-rights"],
  "divorce-document-draft": ["family-law", "women-gender-gbv"],
  "succession-document-draft": ["succession", "family-law"],
  "data-protection-complaint": ["cyber-data", "consumer-protection"],
}

export function isMappedNewDocType(docType: string): boolean {
  return docType in DOC_TYPE_ALIASES || docType in DOC_TYPE_TOPICS
}

export interface RetrievedEvidence {
  provision: LegalProvision
  source: LegalSource
  keywordScore: number // 0..1 — share of provision keywords hit
  semanticScore: number // 0..1 — trigram Jaccard similarity
  combinedScore: number // 0.6 * keyword + 0.4 * semantic
  matchedKeywords: string[]
}

export interface SemanticOnlyCandidate {
  provisionId: string
  sourceId: string
  semanticScore: number
  reasonExcluded: string
}

export interface RetrievalResult {
  docType: string
  legalIssues: string[]
  evidence: RetrievedEvidence[]
  semanticOnly: SemanticOnlyCandidate[]
  sufficient: boolean
  limitationNotice: string | null
  retrievedAt: string
}

function trigrams(text: string): Set<string> {
  const normalized = text.toLowerCase().replace(/\s+/g, " ").trim()
  const grams = new Set<string>()
  for (let i = 0; i + 3 <= normalized.length; i++) {
    grams.add(normalized.slice(i, i + 3))
  }
  return grams
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0
  let intersection = 0
  for (const item of a) {
    if (b.has(item)) intersection += 1
  }
  return intersection / (a.size + b.size - intersection)
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

/** Step 1: identify the document type and extract legal-issue signals. */
export function identifyLegalIssues(
  docType: string,
  form: Record<string, string>
): string[] {
  const haystack = `${docType} ${Object.values(form).join(" ")}`.toLowerCase()
  const issueSignals: Array<{ issue: string; patterns: RegExp[] }> = [
    {
      issue: "tenancy and rent",
      patterns: [
        /\brent\b/,
        /\btenant\b/,
        /\blandlord\b/,
        /\btenancy\b/,
        /\blease\b/,
        /\bevict/,
        /\bdeposit\b/,
      ],
    },
    {
      issue: "employment relationship",
      patterns: [
        /\bemploy/,
        /\bsalary\b/,
        /\bwage\b/,
        /\bdismiss/,
        /\bfired\b/,
        /\btermination\b/,
        /\bleave\b/,
        /\bduties\b/,
      ],
    },
    {
      issue: "consumer transaction",
      patterns: [
        /\bconsumer\b/,
        /\brefund\b/,
        /\bfaulty\b/,
        /\bdefective\b/,
        /\bwarranty\b/,
        /\bgoods\b/,
        /\bseller\b/,
        /\bbuyer\b/,
      ],
    },
    {
      issue: "debt recovery",
      patterns: [
        /\bdebt\b/,
        /\bowe[sd]?\b/,
        /\bowed\b/,
        /\bloan\b/,
        /\bpayment\b/,
        /\bamount\b/,
      ],
    },
    {
      issue: "contract formation",
      patterns: [
        /\bagreement\b/,
        /\bcontract\b/,
        /\bscope\b/,
        /\bparties\b/,
        /\bsign\b/,
      ],
    },
    {
      issue: "sworn statement",
      patterns: [
        /\baffidavit\b/,
        /\bswear\b/,
        /\bsworn\b/,
        /\boath\b/,
        /\bdeponent\b/,
        /\bjurat\b/,
        /\bcommissioner\b/,
      ],
    },
    {
      issue: "complaint and redress",
      patterns: [
        /\bcomplaint\b/,
        /\bremedy\b/,
        /\bunfair\b/,
        /\bdispute\b/,
        /\btribunal\b/,
      ],
    },
    {
      issue: "family and marriage",
      patterns: [
        /\bmarriage\b/,
        /\bmarried\b/,
        /\bspouse\b/,
        /\bhusband\b/,
        /\bwife\b/,
        /\bdivorce\b/,
        /\bmatrimonial\b/,
      ],
    },
    {
      issue: "children",
      patterns: [
        /\bchild\b/,
        /\bchildren\b/,
        /\bcustody\b/,
        /\bmaintenance\b/,
        /\bguardian/,
        /\badopt/,
        /\bparental\b/,
      ],
    },
    {
      issue: "inheritance and succession",
      patterns: [
        /\binherit/,
        /\bsuccession\b/,
        /\bwill\b/,
        /\bexecutor\b/,
        /\bdependant/,
        /\bprobate\b/,
        /\bintestate\b/,
      ],
    },
    {
      issue: "land",
      patterns: [
        /\bland\b/,
        /\bplot\b/,
        /\btitle deed\b/,
        /\bregistry\b/,
        /\bconveyance\b/,
        /\bcaveat\b/,
      ],
    },
    {
      issue: "criminal procedure and rights",
      patterns: [
        /\barrest/,
        /\bbail\b/,
        /\bcharge sheet\b/,
        /\bpolice\b/,
        /\baccused\b/,
        /\bprosecut/,
        /\bremand\b/,
      ],
    },
    {
      issue: "business organisations",
      patterns: [
        /\bcompany\b/,
        /\bcompanies\b/,
        /\bpartnership\b/,
        /\bshareholder\b/,
        /\bdirector\b/,
        /\bincorporat/,
      ],
    },
    {
      issue: "data protection and cybercrime",
      patterns: [
        /\bpersonal data\b/,
        /\bprivacy\b/,
        /\bcyber/,
        /\bhack/,
        /\bonline fraud\b/,
        /\bdata breach\b/,
      ],
    },
    {
      issue: "road traffic",
      patterns: [
        /\btraffic\b/,
        /\bvehicle\b/,
        /\bdriver\b/,
        /\baccident\b/,
        /\binsurance\b/,
        /\bpsv\b/,
        /\bmatatu\b/,
      ],
    },
    {
      issue: "workplace injury and safety",
      patterns: [
        /\binjury\b/,
        /\binjured\b/,
        /\bworkplace\b/,
        /\bsafety\b/,
        /\boccupational\b/,
      ],
    },
    {
      issue: "administrative action",
      patterns: [
        /\badministrative\b/,
        /\bpublic office\b/,
        /\bmaladministration\b/,
        /\bjudicial review\b/,
        /\bministry\b/,
        /\bcounty government\b/,
      ],
    },
    {
      issue: "disability rights",
      patterns: [
        /\bdisabilit/,
        /\bdisabled\b/,
        /\bwheelchair\b/,
        /\baccessibility\b/,
        /\bimpairment\b/,
      ],
    },
    {
      issue: "health insurance",
      patterns: [
        /\bhealth insurance\b/,
        /\bnational hospital insurance\b/,
        /\bnhif\b/,
        /\bsocial health\b/,
      ],
    },
    {
      issue: "tax and revenue",
      patterns: [
        /\btax\b/,
        /\bvat\b/,
        /\bkra\b/,
        /\bincome tax\b/,
        /\bpaye\b/,
        /\btax return\b/,
        /\bcustoms\b/,
        /\bkodi\b/,
        /\bushuru\b/,
      ],
    },
    {
      issue: "intellectual property",
      patterns: [
        /\bcopyright\b/,
        /\btrademark\b/,
        /\btrade mark\b/,
        /\bpatent\b/,
        /\bintellectual property\b/,
        /\bpiracy\b/,
        /\binfringement\b/,
        /\bhakimiliki\b/,
        /\bchapa\b/,
      ],
    },
    {
      issue: "environment and climate",
      patterns: [
        /\benvironment\b/,
        /\bpollution\b/,
        /\bclimate\b/,
        /\bforest\b/,
        /\bwater permit\b/,
        /\beia\b/,
        /\bnema\b/,
        /\bmazingira\b/,
        /\buchafuzi\b/,
      ],
    },
    {
      issue: "banking and insurance",
      patterns: [
        /\bbank\b/,
        /\bloan\b/,
        /\bcredit\b/,
        /\binsurance\b/,
        /\bpolicy\b/,
        /\bclaim\b/,
        /\bbenki\b/,
        /\bmkopo\b/,
        /\bbima\b/,
      ],
    },
    {
      issue: "immigration and citizenship",
      patterns: [
        /\bimmigration\b/,
        /\brefugee\b/,
        /\bcitizenship\b/,
        /\bwork permit\b/,
        /\bpassport\b/,
        /\bdeport/,
        /\buhamiaji\b/,
        /\buraia\b/,
        /\bmkimbizi\b/,
      ],
    },
    {
      issue: "education and health",
      patterns: [
        /\beducation\b/,
        /\bschool\b/,
        /\bfees\b/,
        /\bhealth\b/,
        /\bhospital\b/,
        /\bshif\b/,
        /\belimu\b/,
        /\bshule\b/,
        /\bafya\b/,
      ],
    },
    {
      issue: "elections and public procurement",
      patterns: [
        /\belection\b/,
        /\bvoter\b/,
        /\bnomination\b/,
        /\btender\b/,
        /\bprocurement\b/,
        /\bzabuni\b/,
        /\buchaguzi\b/,
      ],
    },
    {
      issue: "courts and legal aid",
      patterns: [
        /\badvocate\b/,
        /\blawyer\b/,
        /\blegal aid\b/,
        /\bsmall claims\b/,
        /\bhigh court\b/,
      ],
    },
  ]
  return issueSignals
    .filter(({ patterns }) =>
      patterns.some((pattern) => pattern.test(haystack))
    )
    .map(({ issue }) => issue)
}

/**
 * Steps 2–5: search the repository and verify applicability.
 * `asOfDate` is an ISO date string; provisions whose source commenced
 * after that date, or whose source is superseded/withdrawn, are excluded.
 */
export function retrieveLegalEvidence(
  docType: string,
  form: Record<string, string>,
  asOfDate: string = new Date().toISOString().slice(0, 10),
  maxEvidence = 3
): RetrievalResult {
  const legalIssues = identifyLegalIssues(docType, form)
  const aliases = DOC_TYPE_ALIASES[docType] ?? []
  const docTopics = DOC_TYPE_TOPICS[docType] ?? []
  const isNewType = isMappedNewDocType(docType)
  const queryText = `${docType.replace(/-/g, " ")} ${aliases.join(" ")} ${legalIssues.join(" ")} ${Object.values(form).join(" ")}`
  const queryTrigrams = trigrams(queryText)

  const evidence: RetrievedEvidence[] = []
  const semanticOnly: SemanticOnlyCandidate[] = []

  for (const provision of ALL_PROVISIONS) {
    const source = getAnySourceById(provision.sourceId)
    if (!source) continue

    // Gate 1 — authority: withdrawn, superseded or repealed sources are never evidence.
    if (
      source.verificationStatus === "withdrawn" ||
      source.verificationStatus === "superseded" ||
      getSourceStatus(source) === "repealed"
    ) {
      continue
    }
    if (
      provision.verificationStatus === "withdrawn" ||
      provision.verificationStatus === "superseded"
    ) {
      continue
    }

    // Gate 2 — temporal applicability: the law must have commenced on/before the relevant date.
    if (source.effectiveDate > asOfDate) continue

    // Gate 3 — document-type allowlist (step 2 of the pipeline).
    const allowsOriginalDocType = provision.docTypes.includes(docType)
    const allowsAlias = aliases.some((alias) => provision.docTypes.includes(alias))
    const provisionTopics = getProvisionTopicIds(provision)
    const allowsTopic =
      isNewType && docTopics.some((topicId) => provisionTopics.includes(topicId))
    const allowsDocType = isNewType
      ? allowsOriginalDocType || allowsAlias || allowsTopic
      : allowsOriginalDocType

    // Keyword retrieval: whole-word/phrase hits against keywords + heading + summary.
    const searchable =
      `${provision.keywords.join(" ")} ${provision.heading} ${provision.summary}`.toLowerCase()
    let matchedKeywords = provision.keywords.filter((keyword) =>
      new RegExp(`\\b${escapeRegExp(keyword.toLowerCase())}\\b`).test(
        queryText.toLowerCase()
      )
    )
    if (isNewType && allowsDocType && matchedKeywords.length === 0) {
      const topicKeywords = docTopics
        .flatMap((topicId) => TOPIC_BY_ID[topicId]?.keywords ?? [])
      matchedKeywords = [...new Set(topicKeywords)].filter((keyword) =>
        new RegExp(`\\b${escapeRegExp(keyword.toLowerCase())}\\b`).test(
          queryText.toLowerCase()
        )
      )
    }
    const keywordScore =
      provision.keywords.length === 0
        ? 0
        : Math.min(1, matchedKeywords.length / Math.max(1, provision.keywords.length))

    // Semantic retrieval: trigram Jaccard over provision search text.
    const semanticScore = jaccard(queryTrigrams, trigrams(searchable))

    if (!allowsDocType) {
      if (semanticScore >= 0.08) {
        semanticOnly.push({
          provisionId: provision.id,
          sourceId: provision.sourceId,
          semanticScore,
          reasonExcluded: `Does not apply to document type "${docType}" — semantic similarity alone is not proof of applicability.`,
        })
      }
      continue
    }

    // Hard rule: keyword overlap is required; semantic-only matches are reported, never cited.
    if (matchedKeywords.length === 0) {
      if (semanticScore >= 0.08) {
        semanticOnly.push({
          provisionId: provision.id,
          sourceId: provision.sourceId,
          semanticScore,
          reasonExcluded:
            "No keyword/phrase overlap with the request — semantic similarity alone is not proof of applicability.",
        })
      }
      continue
    }

    evidence.push({
      provision,
      source,
      keywordScore,
      semanticScore,
      combinedScore: 0.6 * keywordScore + 0.4 * semanticScore,
      matchedKeywords,
    })
  }

  evidence.sort((a, b) => b.combinedScore - a.combinedScore)
  const topEvidence = evidence.slice(0, maxEvidence)
  semanticOnly.sort((a, b) => b.semanticScore - a.semanticScore)

  const sufficient = topEvidence.length > 0
  const limitationNotice = sufficient
    ? null
    : "HAKI AI could not verify an applicable legal provision for this document in its repository of Kenyan sources. " +
      "No legal authority is cited below. Please add more detail about the legal issue, or ask a licensed advocate of the High Court of Kenya to identify the applicable law."

  return {
    docType,
    legalIssues,
    evidence: topEvidence,
    semanticOnly: semanticOnly.slice(0, 5),
    sufficient,
    limitationNotice,
    retrievedAt: new Date().toISOString(),
  }
}
