import {
  LEGAL_PROVISIONS,
  LEGAL_SOURCES,
  type LegalProvision,
  type LegalSource,
  type LegalStatus,
  type LegalSourceType,
  type VerificationStatus,
} from "../legal-sources"
import { EXTENDED_PROVISIONS, EXTENDED_SOURCES } from "./extended-sources"
import { INSTITUTIONS, LEGAL_TOPICS, SOURCE_TOPIC_MAP, TOPIC_BY_ID } from "./taxonomy"
import kbChunkFile from "../../data/generated/kb-chunks.json"
import type { KbChunk, KnowledgeKind } from "./kb-chunk-types"

export type { KbChunk, KnowledgeKind } from "./kb-chunk-types"

export interface KnowledgeEntry {
  id: string
  kind: KnowledgeKind
  title: string
  citation: string
  section: string
  heading: string
  text: string
  keywords: string[]
  topicIds: string[]
  url: string
  status: LegalStatus
  verificationStatus: VerificationStatus
  sourceId?: string
  sourceType: LegalSourceType
  citationAllowed: boolean
  verificationNote?: string
}

export const ALL_SOURCES: LegalSource[] = [...LEGAL_SOURCES, ...EXTENDED_SOURCES]
export const ALL_PROVISIONS: LegalProvision[] = [
  ...LEGAL_PROVISIONS,
  ...EXTENDED_PROVISIONS,
]

const SOURCE_INDEX = new Map<string, LegalSource>(
  ALL_SOURCES.map((source) => [source.id, source]),
)
const PROVISION_INDEX = new Map<string, LegalProvision>(
  ALL_PROVISIONS.map((provision) => [provision.id, provision]),
)

export function getAnySourceById(id: string): LegalSource | undefined {
  return SOURCE_INDEX.get(id)
}

export function getAnyProvisionById(id: string): LegalProvision | undefined {
  return PROVISION_INDEX.get(id)
}

export function getSourceStatus(source: LegalSource): LegalStatus {
  return source.status ?? "in-force"
}

export function getSourceType(source: LegalSource): LegalSourceType {
  return source.sourceType ?? (source.id === "constitution-ke-2010" ? "constitution" : "act")
}

export function getProvisionTopicIds(provision: LegalProvision): string[] {
  const source = SOURCE_INDEX.get(provision.sourceId)
  return [
    ...new Set([
      ...(SOURCE_TOPIC_MAP[provision.sourceId] ?? []),
      ...(source?.topicIds ?? []),
    ]),
  ]
}

export function isCitationAllowed(
  status: VerificationStatus | undefined,
  legalStatus: LegalStatus | undefined,
): boolean {
  if (status === "withdrawn" || status === "superseded") return false
  if (legalStatus === "repealed") return false
  return true
}

export function provisionToKnowledgeEntry(provision: LegalProvision): KnowledgeEntry | null {
  const source = SOURCE_INDEX.get(provision.sourceId)
  if (!source) return null
  const legalStatus = getSourceStatus(source)
  return {
    id: provision.id,
    kind: "provision",
    title: source.title,
    citation: source.citation,
    section: provision.articleOrSection,
    heading: provision.heading,
    text: `${provision.heading}. ${provision.summary} ${provision.contextNote}`.trim(),
    keywords: provision.keywords,
    topicIds: getProvisionTopicIds(provision),
    url: provision.sourceUrl || source.sourceUrl,
    status: legalStatus,
    verificationStatus: provision.verificationStatus,
    sourceId: source.id,
    sourceType: getSourceType(source),
    citationAllowed: isCitationAllowed(provision.verificationStatus, legalStatus),
    verificationNote:
      provision.verificationStatus === "sourced-pending-fulltext-check"
        ? "Summary indexed from a Kenya Law source; confirm the full text on Kenya Law."
        : undefined,
  }
}

function flattenGuide(topicId: string): string {
  const topic = TOPIC_BY_ID[topicId]
  if (!topic) return ""
  const g = topic.guide
  return [
    g.overview.en,
    g.overview.sw,
    ...g.rights.en,
    ...g.rights.sw,
    ...g.steps.en,
    ...g.steps.sw,
    ...g.help.en,
    ...g.help.sw,
  ].join(" ")
}

const PROVISION_ENTRIES: KnowledgeEntry[] = ALL_PROVISIONS.map(provisionToKnowledgeEntry).filter(
  (entry): entry is KnowledgeEntry => Boolean(entry),
)

const GUIDE_ENTRIES: KnowledgeEntry[] = LEGAL_TOPICS.map((topic) => ({
  id: `guide:${topic.id}`,
  kind: "guide" as const,
  title: `${topic.name.en} / ${topic.name.sw}`,
  citation: "HAKI AI topic guide",
  section: "Topic guide",
  heading: topic.name.en,
  text: `${topic.description.en} ${topic.description.sw} ${flattenGuide(topic.id)}`,
  keywords: [
    ...topic.keywords,
    topic.name.en.toLowerCase(),
    topic.name.sw.toLowerCase(),
    topic.id.replace(/-/g, " "),
  ],
  topicIds: [topic.id],
  url: "https://kenyalaw.org",
  status: "in-force" as LegalStatus,
  verificationStatus: "sourced-pending-fulltext-check" as VerificationStatus,
  sourceType: "guide" as LegalSourceType,
  citationAllowed: false,
  verificationNote: "General topic guide written for HAKI AI; confirm authorities on Kenya Law.",
}))

const INSTITUTION_ENTRIES: KnowledgeEntry[] = INSTITUTIONS.map((inst) => ({
  id: `institution:${inst.id}`,
  kind: "institution" as const,
  title: inst.name,
  citation: "Kenyan public institution",
  section: "Institution",
  heading: inst.name,
  text: inst.description,
  keywords: inst.keywords,
  topicIds: inst.topicIds,
  url: inst.url,
  status: "in-force" as LegalStatus,
  verificationStatus: "sourced-pending-fulltext-check" as VerificationStatus,
  sourceType: "guide" as LegalSourceType,
  citationAllowed: false,
  verificationNote: "Contact details and URLs should be confirmed with the institution.",
}))

const INGESTED_CHUNKS: KbChunk[] = Array.isArray(
  (kbChunkFile as { chunks?: unknown }).chunks,
)
  ? ((kbChunkFile as { chunks: KbChunk[] }).chunks ?? [])
  : []

const CHUNK_ENTRIES: KnowledgeEntry[] = INGESTED_CHUNKS.map((chunk) => {
  const source = chunk.sourceId ? SOURCE_INDEX.get(chunk.sourceId) : undefined
  const status: LegalStatus = chunk.status ?? (source ? getSourceStatus(source) : "in-force")
  const verificationStatus: VerificationStatus =
    chunk.verificationStatus ?? "sourced-pending-fulltext-check"
  const sourceType: LegalSourceType =
    chunk.sourceType ?? (source ? getSourceType(source) : "guide")
  const kind: KnowledgeKind =
    chunk.kind ??
    (sourceType === "judgment"
      ? "judgment"
      : sourceType === "guide"
        ? "guide"
        : "document")
  return {
    id: chunk.id,
    kind,
    title: chunk.title,
    citation: chunk.citation ?? "HAKI AI knowledge library",
    section: chunk.section ?? "Document",
    heading: chunk.heading ?? chunk.title,
    text: chunk.text,
    keywords: chunk.keywords ?? [],
    topicIds: (chunk.topicIds ?? []).filter((topicId) => Boolean(TOPIC_BY_ID[topicId])),
    url: chunk.url ?? "",
    status,
    verificationStatus,
    sourceId: chunk.sourceId,
    sourceType,
    citationAllowed: Boolean(chunk.citationAllowed) && isCitationAllowed(verificationStatus, status),
    verificationNote:
      chunk.citationAllowed
        ? "Confirm the full document on the official publisher's page."
        : "Auxiliary knowledge-library material; confirm the legal position on Kenya Law.",
  }
})

export const ALL_ENTRIES: KnowledgeEntry[] = [
  ...PROVISION_ENTRIES,
  ...GUIDE_ENTRIES,
  ...INSTITUTION_ENTRIES,
  ...CHUNK_ENTRIES,
]

export function getKnowledgeEntryById(id: string): KnowledgeEntry | undefined {
  return ALL_ENTRIES.find((entry) => entry.id === id)
}

export function getEntriesByTopic(topicId: string): KnowledgeEntry[] {
  return ALL_ENTRIES.filter((entry) => entry.topicIds.includes(topicId))
}

export function getEntriesByKind(kind: KnowledgeKind): KnowledgeEntry[] {
  return ALL_ENTRIES.filter((entry) => entry.kind === kind)
}

export const REPOSITORY_STATS = {
  sources: ALL_SOURCES.length,
  provisions: ALL_PROVISIONS.length,
  topics: LEGAL_TOPICS.length,
  institutions: INSTITUTIONS.length,
  guides: GUIDE_ENTRIES.length,
  chunks: CHUNK_ENTRIES.length,
  entries: ALL_ENTRIES.length,
  lastIngestedAt: (kbChunkFile as { generatedAt?: string }).generatedAt ?? null,
} as const

export function getRepositoryStats() {
  const byKind: Record<string, number> = {}
  const byStatus: Record<string, number> = {}
  for (const entry of ALL_ENTRIES) {
    byKind[entry.kind] = (byKind[entry.kind] ?? 0) + 1
    byStatus[entry.status] = (byStatus[entry.status] ?? 0) + 1
  }
  return { ...REPOSITORY_STATS, byKind, byStatus }
}
