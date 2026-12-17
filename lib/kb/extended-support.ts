import type { LegalProvision, LegalSource, LegalSourceType, LegalStatus } from "../legal-sources"

export const EXTENDED_AS_AT = "2026-12-17"
export const EXTENDED_LICENSE =
  "Legislative content carries no copyright; Kenya Law PDF copies are licensed CC BY-NC-SA 4.0 — see source page."
export const KENYA_LAW_AKN = "https://kenyalaw.org/akn/ke/act"

export function kenyaLawUrl(path: string): string {
  return `${KENYA_LAW_AKN}${path.startsWith("/") ? path : `/${path}`}`
}

export interface SourceSpec {
  id: string
  title: string
  citation: string
  publicationDetails: string
  effectiveDate: string
  path: string
  status?: LegalStatus
  sourceType?: LegalSourceType
  topicIds: string[]
}

export function mkSource(spec: SourceSpec): LegalSource {
  return {
    id: spec.id,
    title: spec.title,
    citation: spec.citation,
    jurisdiction: "Kenya",
    publisher: "National Council for Law Reporting (Kenya Law)",
    publicationDetails: spec.publicationDetails,
    effectiveDate: spec.effectiveDate,
    sourceUrl: kenyaLawUrl(spec.path),
    licenseNote: EXTENDED_LICENSE,
    verificationStatus: "sourced-pending-fulltext-check",
    version: 1,
    lastCheckedAt: EXTENDED_AS_AT,
    retrievedAt: EXTENDED_AS_AT,
    status: spec.status ?? "in-force",
    sourceType: spec.sourceType ?? "act",
    topicIds: spec.topicIds,
  }
}

export interface ProvisionSpec {
  id: string
  sourceId: string
  section: string
  heading: string
  summary: string
  contextNote?: string
  keywords: string[]
}

export function mkProvision(source: LegalSource, spec: ProvisionSpec): LegalProvision {
  return {
    id: spec.id,
    sourceId: spec.sourceId,
    articleOrSection: spec.section,
    heading: spec.heading,
    summary: spec.summary,
    contextNote:
      spec.contextNote ??
      `Confirm the exact text of this provision on the Kenya Law source page before relying on it.`,
    keywords: spec.keywords,
    docTypes: [],
    verificationStatus: "sourced-pending-fulltext-check",
    sourceUrl: source.sourceUrl,
    retrievedAt: EXTENDED_AS_AT,
    verbatimQuote: null,
  }
}

export function mkProvisionGroup(
  source: LegalSource,
  specs: Omit<ProvisionSpec, "sourceId">[],
): LegalProvision[] {
  return specs.map((spec) => mkProvision(source, { ...spec, sourceId: source.id }))
}
