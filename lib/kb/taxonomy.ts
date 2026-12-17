import type { LegalInstitution, LegalTopic } from "./taxonomy-types"
import { CORE_TOPICS } from "./topics-core"
import { PEOPLE_TOPICS } from "./topics-people"
import { PROPERTY_TOPICS } from "./topics-property"
import { COMMERCE_TOPICS } from "./topics-commerce"

export type { Bilingual, BilingualList, LegalInstitution, LegalTopic, TopicGuide } from "./taxonomy-types"

export const LEGAL_TOPICS: LegalTopic[] = [
  ...CORE_TOPICS,
  ...PEOPLE_TOPICS,
  ...PROPERTY_TOPICS,
  ...COMMERCE_TOPICS,
]

export const TOPIC_BY_ID: Record<string, LegalTopic> = Object.fromEntries(
  LEGAL_TOPICS.map((topic) => [topic.id, topic]),
)

export function getTopic(id: string): LegalTopic | undefined {
  return TOPIC_BY_ID[id]
}

export const SOURCE_TOPIC_MAP: Record<string, string[]> = {}
for (const topic of LEGAL_TOPICS) {
  for (const sourceId of topic.sourceIds) {
    if (!SOURCE_TOPIC_MAP[sourceId]) SOURCE_TOPIC_MAP[sourceId] = []
    if (!SOURCE_TOPIC_MAP[sourceId].includes(topic.id)) SOURCE_TOPIC_MAP[sourceId].push(topic.id)
  }
}

export const TOPIC_SOURCE_MAP: Record<string, string[]> = Object.fromEntries(
  LEGAL_TOPICS.map((topic) => [topic.id, [...new Set(topic.sourceIds)]]),
)

export function getTopicsForSource(sourceId: string, includeExtended = true): LegalTopic[] {
  return (SOURCE_TOPIC_MAP[sourceId] ?? [])
    .map((id) => TOPIC_BY_ID[id])
    .filter((topic): topic is LegalTopic => Boolean(topic))
    .filter((topic) => includeExtended || topic.sourceIds.includes(sourceId))
}

export function getSourcesForTopic(topicId: string): string[] {
  return TOPIC_SOURCE_MAP[topicId] ?? []
}

export const INSTITUTIONS: LegalInstitution[] = [
  {
    id: "kenya-law",
    name: "Kenya Law",
    description:
      "The National Council for Law Reporting publishes the official Laws of Kenya, judgments and Kenya Gazette notices.",
    url: "https://kenyalaw.org",
    topicIds: ["constitutional-law", "civil-law", "criminal-law", "land-property"],
    keywords: ["kenya law", "laws of kenya", "legal sources", "gazette", "judgments", "sheria za kenya", "hukumu"],
  },
  {
    id: "judiciary",
    name: "Judiciary of Kenya",
    description:
      "Courts of Kenya, including the Supreme Court, Court of Appeal, High Court, Employment and Labour Relations Court and Environment and Land Court.",
    url: "",
    topicIds: ["civil-law", "criminal-law", "land-property", "employment-labour", "family-law", "succession"],
    keywords: ["court", "mahakama", "judge", "hakimu", "judiciary", "e-filing", "case search"],
  },
  {
    id: "national-legal-aid-service",
    name: "National Legal Aid Service (LAS)",
    description:
      "Provides free legal awareness, advice, representation and alternative dispute resolution for indigent persons under the Legal Aid Act, 2016.",
    url: "",
    topicIds: ["human-rights-access-justice", "civil-law", "criminal-law", "family-law"],
    keywords: ["legal aid", "msaada wa kisheria", "free lawyer", "wakili wa bure", "las", "indigent", "wasiojiweza"],
  },
  {
    id: "knchr",
    name: "Kenya National Commission on Human Rights (KNCHR)",
    description:
      "Monitors and protects human rights and receives complaints about human rights violations.",
    url: "",
    topicIds: ["human-rights-access-justice", "constitutional-law"],
    keywords: ["human rights", "haki za binadamu", "knchr", "rights violation", "ukiukaji wa haki"],
  },
  {
    id: "commission-administrative-justice",
    name: "Commission on Administrative Justice (CAJ / Ombudsman)",
    description:
      "The Ombudsman investigates maladministration and complaints against public bodies.",
    url: "",
    topicIds: ["administrative-law", "human-rights-access-justice"],
    keywords: ["ombudsman", "caj", "maladministration", "utawala mbaya", "complaint against government"],
  },
  {
    id: "odpc",
    name: "Office of the Data Protection Commissioner (ODPC)",
    description:
      "Enforces the Data Protection Act, 2019 and handles complaints about misuse of personal data.",
    url: "",
    topicIds: ["cyber-data", "consumer-protection"],
    keywords: ["data protection", "odpc", "privacy", "faragha", "personal data", "data binafsi", "data breach"],
  },
  {
    id: "nema",
    name: "National Environment Management Authority (NEMA)",
    description:
      "Issues environmental impact assessment licences and enforces environmental law under EMCA.",
    url: "",
    topicIds: ["environment", "community-land-natural-resources"],
    keywords: ["nema", "environment", "mazingira", "eia", "pollution", "uchafuzi"],
  },
  {
    id: "kra",
    name: "Kenya Revenue Authority (KRA)",
    description:
      "Administers income tax, VAT, customs and other taxes and provides taxpayer services through iTax.",
    url: "",
    topicIds: ["tax-law", "business-corporate"],
    keywords: ["kra", "tax", "kodi", "itax", "vat", "paye", "tin", "tax return"],
  },
  {
    id: "ntsa",
    name: "National Transport and Safety Authority (NTSA)",
    description:
      "Regulates driving licences, vehicle registration, inspection and road safety.",
    url: "",
    topicIds: ["traffic-road-safety", "insurance"],
    keywords: ["ntsa", "driving licence", "leseni", "vehicle", "gari", "traffic", "trafiki", "road safety"],
  },
  {
    id: "business-registration-service",
    name: "Business Registration Service (BRS)",
    description:
      "Registers companies, business names, partnerships and other commercial entities.",
    url: "",
    topicIds: ["business-corporate", "intellectual-property"],
    keywords: ["brs", "company registration", "usajili wa kampuni", "business name", "partnership", "registrar"],
  },
  {
    id: "ppra",
    name: "Public Procurement Regulatory Authority (PPRA)",
    description:
      "Regulates public procurement and asset disposal and monitors compliance with the Public Procurement and Asset Disposal Act, 2015.",
    url: "",
    topicIds: ["public-procurement", "public-finance"],
    keywords: ["ppra", "procurement", "tender", "zabuni", "ununuzi wa umma"],
  },
  {
    id: "competition-authority",
    name: "Competition Authority of Kenya",
    description:
      "Enforces competition and consumer protection law and receives consumer complaints about unfair market conduct.",
    url: "",
    topicIds: ["consumer-protection", "business-corporate"],
    keywords: ["competition", "ushindani", "consumer", "mtumiaji", "refund", "marejesho", "unfair business"],
  },
  {
    id: "insurance-regulatory-authority",
    name: "Insurance Regulatory Authority (IRA)",
    description:
      "Licenses and supervises insurers, brokers and agents and handles insurance consumer complaints.",
    url: "",
    topicIds: ["insurance", "traffic-road-safety"],
    keywords: ["ira", "insurance", "bima", "claim", "dai la bima", "motor insurance"],
  },
  {
    id: "central-bank-of-kenya",
    name: "Central Bank of Kenya (CBK)",
    description:
      "Regulates the financial sector, issues currency and handles complaints about banks and payment services.",
    url: "",
    topicIds: ["banking-finance"],
    keywords: ["cbk", "central bank", "benki kuu", "bank", "benki", "loan", "mkopo", "mobile money"],
  },
  {
    id: "kenya-industrial-property-institute",
    name: "Kenya Industrial Property Institute (KIPI)",
    description:
      "Registers trademarks, patents, utility models and industrial designs.",
    url: "",
    topicIds: ["intellectual-property"],
    keywords: ["kipi", "trademark", "chapa ya biashara", "patent", "hataza", "copyright", "hakimiliki"],
  },
  {
    id: "kenya-copyright-board",
    name: "Kenya Copyright Board (KECOBO)",
    description:
      "Registers copyright works and enforces copyright law.",
    url: "",
    topicIds: ["intellectual-property"],
    keywords: ["kecobo", "copyright", "hakimiliki", "music", "muziki", "piracy"],
  },
  {
    id: "kenya-police-service",
    name: "Kenya Police Service",
    description:
      "Investigates crime, receives reports and issues police abstracts (OB). Emergency lines: 999, 112, 911.",
    url: "",
    topicIds: ["criminal-law", "traffic-road-safety", "cyber-data", "women-gender-gbv"],
    keywords: ["police", "polisi", "999", "112", "911", "ob", "police station", "kituo cha polisi", "dci"],
  },
  {
    id: "odpp",
    name: "Office of the Director of Public Prosecutions (ODPP)",
    description:
      "Conducts criminal prosecutions and liaises with victims of crime.",
    url: "",
    topicIds: ["criminal-law", "human-rights-access-justice"],
    keywords: ["odpp", "prosecution", "mashtaka", "dpp", "criminal case"],
  },
  {
    id: "eacc",
    name: "Ethics and Anti-Corruption Commission (EACC)",
    description:
      "Investigates corruption, abuse of office and unethical conduct in the public and private sectors.",
    url: "",
    topicIds: ["public-finance", "public-procurement", "criminal-law"],
    keywords: ["eacc", "corruption", "rushwa", "bribery", "abuse of office", "matumizi mabaya"],
  },
  {
    id: "fida-kenya",
    name: "FIDA-Kenya",
    description:
      "Provides legal aid, representation and advocacy for women and children.",
    url: "",
    topicIds: ["women-gender-gbv", "family-law", "children-rights"],
    keywords: ["fida", "women", "wanawake", "legal aid", "gbv", "divorce", "talaka", "children"],
  },
  {
    id: "kenya-law-reform",
    name: "Kenya Law Reform Commission",
    description:
      "Reviews and reforms Kenyan law and provides legal research and law reform resources.",
    url: "",
    topicIds: ["constitutional-law", "human-rights-access-justice"],
    keywords: ["law reform", "klrc", "reform", "legal research"],
  },
]
