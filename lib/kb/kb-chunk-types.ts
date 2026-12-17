import type {
  LegalSourceType,
  LegalStatus,
  VerificationStatus,
} from "../legal-sources"

export type KnowledgeKind =
  | "provision"
  | "guide"
  | "institution"
  | "document"
  | "judgment"

export interface KbChunk {
  id: string
  title: string
  citation?: string
  section?: string
  heading?: string
  text: string
  keywords?: string[]
  topicIds: string[]
  url?: string
  sourceType?: LegalSourceType
  status?: LegalStatus
  verificationStatus?: VerificationStatus
  citationAllowed?: boolean
  sourceId?: string
  kind?: KnowledgeKind
  language?: string
  lastCheckedAt?: string
}

export interface KbChunkFile {
  generatedAt: string
  chunks: KbChunk[]
}
