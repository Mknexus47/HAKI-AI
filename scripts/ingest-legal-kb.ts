import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import type { KbChunk, KbChunkFile, KnowledgeKind } from "../lib/kb/kb-chunk-types"
import type { LegalSourceType, LegalStatus, VerificationStatus } from "../lib/legal-sources"

export type FrontmatterValue = string | string[] | boolean

export interface ParsedMarkdownDoc {
  fileName: string
  frontmatter: Record<string, FrontmatterValue>
  body: string
  title: string
  id: string
}

export interface ChunkOptions {
  maxChars?: number
  overlapChars?: number
}

function unquote(value: string): string {
  const trimmed = value.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1)
  }
  return trimmed
}

function parseFrontmatterValue(raw: string): FrontmatterValue {
  const trimmed = raw.trim()
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    const inner = trimmed.slice(1, -1).trim()
    if (!inner) return []
    return inner
      .split(",")
      .map((item) => unquote(item))
      .filter(Boolean)
  }
  if (/^true$/i.test(trimmed)) return true
  if (/^false$/i.test(trimmed)) return false
  return unquote(trimmed)
}

export function parseFrontmatter(markdown: string): {
  frontmatter: Record<string, FrontmatterValue>
  body: string
} {
  const normalized = markdown.replace(/\r\n/g, "\n")
  if (!normalized.startsWith("---\n") && normalized !== "---") {
    return { frontmatter: {}, body: normalized.trim() }
  }
  const end = normalized.indexOf("\n---", 4)
  if (end === -1) {
    return { frontmatter: {}, body: normalized.trim() }
  }
  const header = normalized.slice(4, end)
  const remainder = normalized.slice(end + 4).replace(/^\n/, "")
  const frontmatter: Record<string, FrontmatterValue> = {}
  let currentKey: string | null = null
  for (const line of header.split("\n")) {
    if (!line.trim()) continue
    if (/^\s*-\s+/.test(line) && currentKey) {
      const existing = frontmatter[currentKey]
      const value = unquote(line.replace(/^\s*-\s+/, ""))
      if (Array.isArray(existing)) existing.push(value)
      else frontmatter[currentKey] = [value]
      continue
    }
    const match = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/)
    if (!match) continue
    const [, key, rawValue] = match
    currentKey = key
    if (rawValue.trim() === "") {
      frontmatter[key] = []
    } else {
      frontmatter[key] = parseFrontmatterValue(rawValue)
    }
  }
  return { frontmatter, body: remainder.trim() }
}

export function parseMarkdownDocument(markdown: string, fileName: string): ParsedMarkdownDoc {
  const { frontmatter, body } = parseFrontmatter(markdown)
  const fallbackId = fileName.replace(/\.md$/i, "").toLowerCase().replace(/[^a-z0-9]+/g, "-")
  const id = typeof frontmatter.id === "string" && frontmatter.id ? frontmatter.id : fallbackId
  const title =
    typeof frontmatter.title === "string" && frontmatter.title
      ? frontmatter.title
      : id.replace(/-/g, " ")
  return { fileName, frontmatter, body, title, id }
}

function splitLongParagraph(paragraph: string, maxChars: number): string[] {
  if (paragraph.length <= maxChars) return [paragraph]
  const sentences = paragraph.split(/(?<=[.!?])\s+/).filter(Boolean)
  if (sentences.length <= 1) {
    const pieces: string[] = []
    for (let i = 0; i < paragraph.length; i += maxChars) {
      pieces.push(paragraph.slice(i, i + maxChars).trim())
    }
    return pieces.filter(Boolean)
  }
  const pieces: string[] = []
  let current = ""
  for (const sentence of sentences) {
    if (current && current.length + sentence.length + 1 > maxChars) {
      pieces.push(current.trim())
      current = sentence
    } else {
      current = current ? `${current} ${sentence}` : sentence
    }
  }
  if (current.trim()) pieces.push(current.trim())
  return pieces
}

export function chunkText(text: string, options: ChunkOptions = {}): string[] {
  const maxChars = options.maxChars ?? 1000
  const overlapChars = options.overlapChars ?? 150
  const paragraphs = text
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean)
    .flatMap((paragraph) => splitLongParagraph(paragraph, maxChars))

  const chunks: string[] = []
  let current = ""
  for (const paragraph of paragraphs) {
    const candidate = current ? `${current}\n\n${paragraph}` : paragraph
    if (candidate.length <= maxChars) {
      current = candidate
      continue
    }
    if (current) {
      chunks.push(current.trim())
      const tail = overlapChars > 0 ? current.slice(-overlapChars) : ""
      current = `${tail}\n\n${paragraph}`.trim()
    } else {
      current = paragraph
    }
  }
  if (current.trim()) chunks.push(current.trim())
  return chunks
}

function asString(value: FrontmatterValue | undefined, fallback = ""): string {
  return typeof value === "string" ? value : fallback
}

function asStringArray(value: FrontmatterValue | undefined): string[] {
  if (Array.isArray(value)) return value
  if (typeof value === "string" && value.trim()) return [value.trim()]
  return []
}

function asBoolean(value: FrontmatterValue | undefined, fallback = false): boolean {
  return typeof value === "boolean" ? value : fallback
}

function kindForSourceType(sourceType: LegalSourceType): KnowledgeKind {
  if (sourceType === "judgment") return "judgment"
  if (sourceType === "guide") return "guide"
  return "document"
}

export function documentToChunks(
  doc: ParsedMarkdownDoc,
  options: ChunkOptions = {},
): KbChunk[] {
  const fm = doc.frontmatter
  const sourceType = (asString(fm.sourceType, "guide") as LegalSourceType) ?? "guide"
  const status = (asString(fm.status, "in-force") as LegalStatus) ?? "in-force"
  const verificationStatus =
    (asString(fm.verificationStatus, "sourced-pending-fulltext-check") as VerificationStatus) ??
    "sourced-pending-fulltext-check"
  const citationAllowed = asBoolean(fm.citationAllowed, false)
  const topicIds = asStringArray(fm.topicIds)
  const keywords = asStringArray(fm.keywords)
  const url = asString(fm.url)
  const citation = asString(fm.citation, "HAKI AI knowledge library")
  const section = asString(fm.section, "Document")
  const language = asString(fm.language, "en")
  const lastCheckedAt = asString(fm.lastCheckedAt, "2026-12-17")
  const kind = kindForSourceType(sourceType)
  const chunks = chunkText(doc.body, options)
  return chunks.map((chunkBody, index) => ({
    id: `${doc.id}-chunk-${index + 1}`,
    title: doc.title,
    citation,
    section,
    heading: `${doc.title} — Part ${index + 1}`,
    text: chunkBody,
    keywords,
    topicIds,
    url,
    sourceType,
    status,
    verificationStatus,
    citationAllowed,
    kind,
    language,
    lastCheckedAt,
  }))
}

export function buildChunksFromDirectory(
  directory: string,
  options: ChunkOptions = {},
): KbChunk[] {
  if (!fs.existsSync(directory)) return []
  const files = fs
    .readdirSync(directory)
    .filter((file) => file.toLowerCase().endsWith(".md"))
    .sort((a, b) => a.localeCompare(b))
  const chunks: KbChunk[] = []
  for (const fileName of files) {
    const raw = fs.readFileSync(path.join(directory, fileName), "utf8")
    const doc = parseMarkdownDocument(raw, fileName)
    chunks.push(...documentToChunks(doc, options))
  }
  return chunks
}

export function writeKbChunksFile(outputPath: string, chunks: KbChunk[]): KbChunkFile {
  const payload: KbChunkFile = {
    generatedAt: process.env.KB_INGEST_DATE || new Date().toISOString(),
    chunks,
  }
  fs.mkdirSync(path.dirname(outputPath), { recursive: true })
  fs.writeFileSync(outputPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8")
  return payload
}

const invokedDirectly =
  Boolean(process.argv[1]) &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)

if (invokedDirectly) {
  const root = process.cwd()
  const sourceDir = path.join(root, "data", "legal-kb")
  const outputPath = path.join(root, "data", "generated", "kb-chunks.json")
  const chunks = buildChunksFromDirectory(sourceDir)
  const payload = writeKbChunksFile(outputPath, chunks)
  console.log(
    `[haki-kb] Ingested ${payload.chunks.length} chunks from ${sourceDir} → ${outputPath} (generatedAt ${payload.generatedAt})`,
  )
}
