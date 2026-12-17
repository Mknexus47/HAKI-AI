import type { LegalStatus } from "../legal-sources"
import { expandQuery, tokenize } from "../vector-store"
import {
  ALL_ENTRIES,
  type KnowledgeEntry,
  type KnowledgeKind,
} from "./repository"
import { LEGAL_TOPICS } from "./taxonomy"

export interface SearchOptions {
  topK?: number
  topicId?: string
  kind?: KnowledgeKind
  status?: LegalStatus
  citationAllowedOnly?: boolean
  minScore?: number
}

export interface KnowledgeSearchHit {
  entry: KnowledgeEntry
  score: number
  cosine: number
  coverage: number
  headingScore: number
  matchedTerms: string[]
}

interface IndexedEntry {
  entry: KnowledgeEntry
  vector: Map<string, number>
  allTerms: Set<string>
  keywordTerms: Set<string>
  titleTerms: Set<string>
}

interface SearchIndex {
  entries: IndexedEntry[]
  idf: Map<string, number>
}

function buildDocText(entry: KnowledgeEntry): string {
  return [
    entry.title,
    entry.citation,
    entry.heading,
    entry.section,
    entry.text,
    entry.keywords.join(" "),
    entry.topicIds.join(" "),
  ].join(" ")
}

function buildIndex(): SearchIndex {
  const raw = ALL_ENTRIES.map((entry) => {
    const terms = new Set(tokenize(buildDocText(entry)))
    return {
      entry,
      terms,
      keywordTerms: new Set(tokenize(entry.keywords.join(" "))),
      titleTerms: new Set(tokenize(`${entry.title} ${entry.heading} ${entry.citation}`)),
    }
  })
  const docCounts = new Map<string, number>()
  for (const item of raw) {
    for (const term of item.terms) {
      docCounts.set(term, (docCounts.get(term) ?? 0) + 1)
    }
  }
  const total = raw.length || 1
  const idf = new Map<string, number>()
  for (const [term, count] of docCounts) {
    idf.set(term, Math.log((total + 1) / (count + 1)) + 1)
  }
  const indexed: IndexedEntry[] = raw.map((item) => {
    const tf = new Map<string, number>()
    for (const term of tokenize(buildDocText(item.entry))) {
      tf.set(term, (tf.get(term) ?? 0) + 1)
    }
    const vector = new Map<string, number>()
    let norm = 0
    for (const [term, count] of tf) {
      const weight = (1 + Math.log(count)) * (idf.get(term) ?? 1)
      vector.set(term, weight)
      norm += weight * weight
    }
    norm = Math.sqrt(norm) || 1
    for (const [term, weight] of vector) vector.set(term, weight / norm)
    return {
      entry: item.entry,
      vector,
      allTerms: item.terms,
      keywordTerms: item.keywordTerms,
      titleTerms: item.titleTerms,
    }
  })
  return { entries: indexed, idf }
}

const INDEX = buildIndex()

function cosineSimilarity(a: Map<string, number>, b: Map<string, number>): number {
  let dot = 0
  const [small, large] = a.size <= b.size ? [a, b] : [b, a]
  for (const [term, weight] of small) {
    const other = large.get(term)
    if (other) dot += weight * other
  }
  return dot
}

function passesFilters(entry: KnowledgeEntry, options: SearchOptions): boolean {
  if (entry.verificationStatus === "withdrawn" || entry.verificationStatus === "superseded") {
    return false
  }
  if (options.topicId && !entry.topicIds.includes(options.topicId)) return false
  if (options.kind && entry.kind !== options.kind) return false
  if (options.status && entry.status !== options.status) return false
  if (options.citationAllowedOnly && !entry.citationAllowed) return false
  if (entry.status === "repealed" && options.status !== "repealed") return false
  return true
}

export function searchKnowledge(
  query: string,
  options: SearchOptions = {},
): KnowledgeSearchHit[] {
  const trimmed = query.trim()
  if (!trimmed) return []
  const baseTokens = tokenize(trimmed)
  const expandedTokens = [...new Set(expandQuery(trimmed))]
  if (expandedTokens.length === 0) return []

  const tf = new Map<string, number>()
  for (const term of expandQuery(trimmed)) {
    tf.set(term, (tf.get(term) ?? 0) + 1)
  }
  const queryVector = new Map<string, number>()
  let norm = 0
  for (const [term, count] of tf) {
    const weight = (1 + Math.log(count)) * (INDEX.idf.get(term) ?? 1)
    queryVector.set(term, weight)
    norm += weight * weight
  }
  norm = Math.sqrt(norm) || 1
  for (const [term, weight] of queryVector) queryVector.set(term, weight / norm)

  const queryTermList = [...new Set([...baseTokens, ...expandedTokens])]
  const hits: KnowledgeSearchHit[] = []
  for (const item of INDEX.entries) {
    if (!passesFilters(item.entry, options)) continue
    const cosine = cosineSimilarity(queryVector, item.vector)
    const matchedTerms = queryTermList.filter((term) => item.allTerms.has(term))
    if (matchedTerms.length === 0) continue
    const coverage = matchedTerms.length / queryTermList.length
    const headingMatches = matchedTerms.filter((term) => item.titleTerms.has(term)).length
    const headingScore = Math.min(1, headingMatches / Math.max(1, Math.min(queryTermList.length, 4)))
    const keywordMatches = matchedTerms.filter((term) => item.keywordTerms.has(term)).length
    const keywordBoost = Math.min(1, keywordMatches / Math.max(1, Math.min(queryTermList.length, 4)))
    const score =
      0.5 * cosine + 0.22 * coverage + 0.16 * headingScore + 0.12 * keywordBoost
    if (score <= (options.minScore ?? 0.02)) continue
    hits.push({
      entry: item.entry,
      score,
      cosine,
      coverage,
      headingScore,
      matchedTerms: matchedTerms.slice(0, 12),
    })
  }
  hits.sort((a, b) => b.score - a.score)
  return hits.slice(0, options.topK ?? 10)
}

export interface LegalSearchResult {
  query: string
  detectedTopics: string[]
  hits: KnowledgeSearchHit[]
  total: number
}

export function legalSearch(
  query: string,
  options: SearchOptions = {},
): LegalSearchResult {
  const hits = searchKnowledge(query, options)
  return {
    query: query.trim(),
    detectedTopics: detectTopics(query).map((item) => item.topicId),
    hits,
    total: hits.length,
  }
}

export interface DetectedTopic {
  topicId: string
  score: number
  matchedKeywords: string[]
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function keywordMatchesText(lowerText: string, keyword: string): boolean {
  const kw = keyword.trim().toLowerCase()
  if (!kw) return false
  if (kw === "will") {
    return /\b(last will|my will|a will|the will|without a will|write a will|make a will|make my will|will and testament)\b/.test(
      lowerText,
    )
  }
  if (kw.length < 3) {
    return new RegExp(`\\b${escapeRegExp(kw)}\\b`).test(lowerText)
  }
  return new RegExp(`\\b${escapeRegExp(kw)}\\b`).test(lowerText)
}

export function detectTopics(text: string): DetectedTopic[] {
  const lower = text.toLowerCase()
  if (!lower.trim()) return []
  const results: DetectedTopic[] = []
  for (const topic of LEGAL_TOPICS) {
    const matched: string[] = []
    let score = 0
    for (const keyword of topic.keywords) {
      if (keywordMatchesText(lower, keyword)) {
        matched.push(keyword)
        score += keyword.includes(" ") || keyword.length > 12 ? 2 : 1
      }
    }
    const idPhrase = topic.id.replace(/-/g, " ")
    if (new RegExp(`\\b${escapeRegExp(idPhrase)}\\b`).test(lower)) {
      score += 3
      matched.push(idPhrase)
    }
    const nameWords = topic.name.en.toLowerCase().split(/\s+/).filter((w) => w.length > 3)
    if (nameWords.length > 0 && nameWords.every((w) => new RegExp(`\\b${escapeRegExp(w)}\\b`).test(lower))) {
      score += 2
      matched.push(topic.name.en.toLowerCase())
    }
    if (score > 0) {
      results.push({ topicId: topic.id, score, matchedKeywords: [...new Set(matched)] })
    }
  }
  results.sort((a, b) => b.score - a.score)
  return results.slice(0, 5)
}

const LEGAL_CUES = new RegExp(
  [
    "\\b(rights?|law|legal|legally|statute|statutes|section|article|act of parliament|cap\\.?\\s*\\d+)\\b",
    "\\b(court|tribunal|police|magistrate|judge|advocate|lawyer|wakili|mahakama|polisi|hakimu)\\b",
    "\\b(sue|suing|sued|lawsuit|claim|damages|compensation|liability|liable|breach|offence|offense|crime|criminal|arrest|arrested|bail|charge|charged|conviction|appeal)\\b",
    "\\b(contract|agreement|lease|tenancy|landlord|tenant|rent|evict|eviction|deposit|salary|wages|employer|employee|dismissal|terminated|redundancy|leave)\\b",
    "\\b(tax|vat|kra|tender|procurement|company|partnership|shares|shareholder|insurance|bank|loan|refund|warranty|consumer|patent|copyright|trademark|privacy|data protection|cyber|hacked|fraud|scam)\\b",
    "\\b(marriage|divorce|custody|maintenance|inheritance|succession|will|probate|child|children|pregnancy|disability|discrimination|health insurance|education|school fees|immigration|refugee|citizenship|work permit)\\b",
    "\\b(election|voter|nomination|political party|strike|union|maternity|paternity|injury|workplace|environment|pollution|water|forest|climate)\\b",
    "\\b(complain|complaint|report|demand letter|notice|legal aid|msaada wa kisheria|sheria|haki|kosa|adhabu|mkataba|mkataba wa kazi|ardhi|kodi|mirathi|ndoa|talaka|polisi|mahakama|bima|benki|mkopo|biashara|kampuni|kazi|ajira|elimu|afya|mazingira|uchaguzi|ushuru|zabuni|uraia|uhamiaji)\\b",
  ].join("|"),
  "i",
)

export function isLikelyLegalQuestion(question: string): boolean {
  const text = question.trim()
  if (text.length < 4) return false
  const greetingOnly =
    /^(hi+|hello+|hey+|hii+|habari|hujambo|jambo|mambo|asante|thank you|thanks|bye|goodbye|good\s?(morning|afternoon|evening|day))[\s!.,?]*$/i
  if (greetingOnly.test(text)) return false
  if (detectTopics(text).length > 0) return true
  if (LEGAL_CUES.test(text)) return true
  const top = searchKnowledge(text, { topK: 1, minScore: 0 })[0]
  // A single incidental word match (e.g. "best" in "best recipe" hitting
  // "best interests") is not enough; require a substantial retrieval score.
  return Boolean(top && top.score >= 0.5)
}

export interface TopicSummary {
  id: string
  name: { en: string; sw: string }
  description: { en: string; sw: string }
  keywords: string[]
  entryCount: number
  provisionCount: number
  sourceCount: number
  guideEntryId: string
}

export function browseTopics(): TopicSummary[] {
  return LEGAL_TOPICS.map((topic) => {
    const entries = ALL_ENTRIES.filter((entry) => entry.topicIds.includes(topic.id))
    const provisions = entries.filter((entry) => entry.kind === "provision")
    const sourceIds = new Set(provisions.map((entry) => entry.sourceId).filter(Boolean))
    return {
      id: topic.id,
      name: topic.name,
      description: topic.description,
      keywords: topic.keywords,
      entryCount: entries.length,
      provisionCount: provisions.length,
      sourceCount: sourceIds.size,
      guideEntryId: `guide:${topic.id}`,
    }
  })
}

export function getEntrySnippet(entry: KnowledgeEntry, maxLength = 220): string {
  const text = entry.text.replace(/\s+/g, " ").trim()
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength - 1).trimEnd()}…`
}
