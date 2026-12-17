// Local vector index for HAKI AI's legal repository.
//
// Scale note: the verified repository (lib/legal-sources.ts) currently holds
// ~20 provisions across 7 Kenyan Acts — small enough to index in memory at
// module load, with no external vector database required. The index is a
// TF-IDF vector per provision plus cosine similarity search; the design
// mirrors how a hosted vector database (embeddings + ANN) would behave, and
// can be swapped for pgvector/embeddings later without changing callers.
//
// Bilingual queries: provision text is English, so common Swahili legal
// terms in the user's query are expanded to English equivalents before
// embedding (SW_EN_EXPANSION). Both original and expanded tokens count.
//
// Hard rule inherited from lib/legal-retrieval.ts: a high semantic score
// alone never proves a provision is applicable — chat RAG presents
// retrieved provisions as "sources to check", never as verified advice.

import {
  LEGAL_PROVISIONS,
  getSourceById,
  type LegalProvision,
  type LegalSource,
} from "@/lib/legal-sources"

export interface VectorSearchHit {
  provision: LegalProvision
  source: LegalSource
  cosine: number // 0..1
  keywordScore: number // 0..1 share of query terms present in the provision text
  score: number // 0.6 * cosine + 0.4 * keywordScore
  matchedTerms: string[]
}

export const STOPWORDS = new Set([
  // English
  "the", "a", "an", "and", "or", "of", "to", "in", "on", "for", "with",
  "my", "me", "i", "is", "are", "was", "were", "be", "been", "by", "as",
  "at", "from", "that", "this", "it", "its", "their", "our", "your",
  "you", "we", "they", "he", "she", "his", "her", "what", "which", "who",
  "whom", "how", "when", "where", "why", "can", "could", "should", "would",
  "will", "shall", "may", "might", "must", "do", "does", "did", "have",
  "has", "had", "not", "no", "yes", "if", "then", "than", "so", "such",
  "into", "about", "after", "before", "between", "during", "please",
  "kindly", "dear", "hello", "hi", "hey", "tell", "give", "get", "got",
  "out", "kept", "keep", "move", "moved", "still", "even", "also",
  "really", "much", "many", "need", "needs", "want", "wants", "right",
  "rights", "thing", "things", "anyway", "back", "just", "only", "over",
  "am", "was", "been", "being", "there", "here", "one", "two", "let",
  // Swahili
  "ya", "ya_", "wa", "na", "ni", "kwa", "katika", "hii", "hiyo", "ile",
  "hilo", "haya", "sasa", "basi", "lakini", "au", "kama", "pia", "tu",
  "bado", "tayari", "hapa", "pale", "yangu", "wangu", "langu", "dangu",
  "nchi", "sheria", "habari", "tafadhali", "sana", "zaidi", "chini",
  "juu", "baada", "kabla", "wakati", "hadi", "kila", "baadhi", "nini",
  "gani", "lini", "wapi", "kwanini", "nani", "sisi", "nyinyi", "wao",
])

// Common Swahili legal terms → English equivalents used in the repository.
// Matching is on individual tokens (prefix-insensitive: query tokens are
// also matched by startsWith for keys longer than 5 characters).
export const SW_EN_EXPANSION: Record<string, string[]> = {
  mpangaji: ["tenant", "tenancy"],
  wapangaji: ["tenant", "tenancy"],
  pango: ["rent", "tenancy"],
  upangaji: ["tenancy", "tenancy agreement"],
  mmiliki: ["landlord"],
  wenye: ["landlord"],
  "nyumba": ["property", "premises"],
  kodi: ["rent", "tax"],
  kodiya: ["rent"],
  amana: ["deposit"],
  amani: ["deposit"],
  mishahara: ["salary", "wages"],
  mshahara: ["salary", "wages"],
  chelewa: ["late", "delay", "delayed", "overdue"],
  kuchelewa: ["late", "delay", "delayed", "overdue"],
  imechelewa: ["late", "delayed", "overdue", "unpaid"],
  kulipwa: ["paid", "payment"],
  lipwa: ["paid", "payment"],
  kulipia: ["pay", "payment"],
  malipo: ["payment", "paid", "wages"],
  hayajalipwa: ["unpaid", "overdue"],
  kazi: ["employment", "work"],
  ajira: ["employment"],
  mwajiri: ["employer"],
  mfanyakazi: ["employee"],
  kufukuzwa: ["dismissal", "termination"],
  fukuzwa: ["dismissal", "termination"],
  kuajiri: ["employment"],
  deni: ["debt"],
  madai: ["demand", "claim"],
  mkopo: ["loan"],
  mkataba: ["agreement", "contract"],
  biashara: ["business"],
  huduma: ["services"],
  manunuzi: ["consumer", "shopping", "purchase"],
  bidhaa: ["goods"],
  muuzaji: ["seller"],
  manunuzi_: ["consumer"],
  marejesho: ["refund"],
  malalamiko: ["complaint"],
  lalamiko: ["complaint"],
  kilalamu: ["complaint"],
  faini: ["penalty", "fine"],
  dhamana: ["warranty", "bail", "guarantee"],
  saini: ["signature"],
  sainiwa: ["signed"],
  notice: ["notice"],
  kujulishwa: ["notice"],
  kutalaka: ["divorce"],
  talaka: ["divorce"],
  kuachana: ["divorce", "separation"],
  korti: ["court"],
  wizi: ["theft"],
  urithi: ["inheritance", "succession"],
  ndoa: ["marriage", "married"],
  watoto: ["children", "child"],
  mtoto: ["child", "children"],
  malezi: ["custody", "maintenance", "parental"],
  mirathi: ["inheritance", "succession"],
  wosia: ["will", "testament"],
  ardhi: ["land"],
  kiwanja: ["land", "plot"],
  shamba: ["land", "plot"],
  polisi: ["police"],
  kukamatwa: ["arrest", "arrested"],
  kumkamata: ["arrest"],
  leseni: ["licence", "license"],
  gari: ["vehicle"],
  ajali: ["accident"],
  bima: ["insurance"],
  kampuni: ["company"],
  ushirikiano: ["partnership"],
  hisa: ["shares", "share"],
  mahakama: ["court"],
  kesi: ["case", "dispute"],
  afya: ["health"],
  matibabu: ["treatment", "health"],
  ulemavu: ["disability", "disabled"],
  mlemavu: ["disabled"],
  walemavu: ["disabled"],
  ufikivu: ["accessibility"],
  faragha: ["privacy"],
  uvujaji: ["breach"],
  utapeli: ["fraud"],
  udanganyifu: ["fraud"],
  mgomo: ["strike"],
  chama: ["union", "political party"],
  wafanyakazi: ["workers", "employee"],
  jeraha: ["injury"],
  fidia: ["compensation", "damages"],
  wakili: ["advocate", "lawyer"],
  bure: ["free", "legal"],
  kibali: ["licence", "permit", "consent"],
  maamuzi: ["decision"],
  serikali: ["government"],
  ushuru: ["tax", "taxation"],
  kodi_: ["tax"],
  ushahidi: ["evidence", "proof"],
  shahidi: ["witness", "evidence"],
  mshitakiwa: ["accused", "suspect"],
  mtuhumiwa: ["suspect", "accused"],
  benki: ["bank", "banking"],
  riba: ["interest", "interest rate"],
  akaunti: ["account", "bank account"],
  elimu: ["education", "school"],
  shule: ["school", "education"],
  mwanafunzi: ["student", "pupil", "school"],
  chuo: ["college", "university", "education"],
  uhamiaji: ["immigration"],
  uraia: ["citizenship", "nationality"],
  mkimbizi: ["refugee", "asylum"],
  kibali_: ["permit", "consent"],
  uchaguzi: ["election", "elections"],
  kura: ["vote", "voter", "election"],
  mgombea: ["candidate", "nomination"],
  vyama: ["political parties", "unions"],
  zabuni: ["tender", "procurement", "bid"],
  mzabuni: ["bidder", "tenderer"],
  manufaa: ["benefits", "benefit sharing"],
  mazingira: ["environment", "environmental"],
  uchafuzi: ["pollution", "contamination"],
  maji: ["water", "water services"],
  msitu: ["forest", "forests"],
  misitu: ["forests", "forest"],
  miti: ["trees", "forest"],
  hataza: ["patent", "intellectual property"],
  chapa: ["trademark", "brand"],
  hakimiliki: ["copyright"],
  uvumbuzi: ["invention", "patent"],
  ankara: ["invoice", "bill"],
  masharti: ["terms", "conditions"],
  migogoro: ["dispute", "disputes"],
  kukataa: ["refuse", "reject", "deny"],
  kukataliwa: ["rejected", "refusal", "denied"],
  uuzaji: ["sale", "disposal"],
  mnada: ["auction", "disposal"],
  usajili: ["registration", "register"],
  kusajili: ["register", "registration"],
  mkataba_: ["contract", "agreement"],
  malalamiko_: ["complaint", "complaints"],
  ajali_: ["accident", "road accident"],
  bima_: ["insurance"],
  wakala: ["agent", "broker"],
  mtoa: ["provider", "insurer"],
  huduma_: ["services", "service"],
  gharama: ["charges", "fees", "costs"],
  ada: ["fees", "charges"],
  deni_: ["debt", "loan"],
  wadaiwa: ["debtor", "defendant"],
  mdai: ["claimant", "plaintiff"],
  mwathirika: ["victim", "affected person"],
  waathiriwa: ["victims", "victims of crime"],
  ulemavu_: ["disability"],
  afya_: ["health", "healthcare"],
  hospitali: ["hospital", "health"],
  bima_ya_afya: ["health insurance", "social health insurance"],
  uzazi: ["maternity", "birth"],
  mimba: ["pregnancy", "maternity"],
  ndoa_: ["marriage", "married"],
  talaka_: ["divorce"],
  watoto_: ["children", "child"],
  malezi_: ["custody", "maintenance", "parental responsibility"],
  mirathi_: ["succession", "inheritance"],
  wosia_: ["will", "testament", "succession"],
  urithi_: ["inheritance", "succession"],
  ardhi_: ["land", "property"],
  mpangaji_: ["tenant", "tenancy"],
  mmiliki_: ["landlord", "owner"],
  nyumba_: ["house", "property", "rent"],
  kodi_ya_ardhi: ["land rent", "land rates"],
  upangaji_: ["tenancy", "lease"],
  kukodisha: ["lease", "tenancy", "rent"],
  kuhama: ["vacate", "eviction"],
  kufukuzwa_: ["eviction", "dismissal", "termination"],
  amana_: ["deposit", "security deposit"],
  ajira_: ["employment", "job"],
  kazi_: ["employment", "work"],
  mshahara_: ["salary", "wages"],
  mishahara_: ["salaries", "wages"],
  marupurupu: ["allowances", "benefits"],
  posho: ["allowance", "benefits"],
  likizo: ["leave", "annual leave"],
  ujauzito: ["maternity", "pregnancy"],
  kufukuzwa_kazi: ["dismissal", "unfair dismissal", "termination"],
  mgomo_: ["strike", "industrial action"],
  chama_cha_wafanyakazi: ["trade union", "union"],
  mkataba_wa_kazi: ["employment contract", "contract of service"],
  jeraha_: ["injury", "work injury"],
  ajali_kazini: ["workplace accident", "work injury"],
  usalama: ["safety", "security"],
  polisi_: ["police"],
  jinai: ["criminal", "crime"],
  mashtaka: ["charges", "prosecution"],
  hukumu: ["judgment", "sentence"],
  rufaa: ["appeal"],
  dhamana_: ["bail", "bond"],
  rumande: ["custody", "remand"],
  kizuizi: ["custody", "restriction"],
  mahakama_: ["court"],
  wakili_: ["advocate", "lawyer"],
  msaada: ["aid", "assistance", "legal aid"],
  ushauri: ["advice", "legal advice"],
  haki: ["rights", "right"],
  haki_za_binadamu: ["human rights"],
  ubaguzi: ["discrimination"],
  ukiukaji: ["violation", "breach"],
  malalamiko_ya: ["complaint"],
  maombi: ["application", "request"],
  taarifa: ["information", "notice"],
  habari: ["information", "news"],
  kikomo: ["limitation", "limit", "deadline"],
  muda: ["time", "deadline", "period"],
  mwisho: ["deadline", "final"],
  fidia_: ["compensation", "damages"],
  fidia_ya: ["compensation"],
  hasara: ["loss", "damage"],
  uharibifu: ["damage", "destruction"],
  wizi_: ["theft"],
  wizi_wa: ["theft", "robbery"],
  utapeli_: ["fraud", "scam"],
  rushwa: ["bribery", "corruption"],
  ufisadi: ["corruption"],
  kukiri: ["confession", "admit"],
  ushahidi_wa: ["evidence"],
  mashahidi: ["witnesses", "witness"],
  usuluhishi: ["conciliation", "mediation", "arbitration"],
  upatanisho: ["mediation", "reconciliation"],
  mazungumzo: ["negotiation", "mediation"],
  mkataba_wa: ["contract", "agreement"],
  mauzo: ["sale", "goods"],
  bidhaa_: ["goods", "products"],
  mnunuzi: ["buyer", "purchaser"],
  muuzaji_: ["seller", "vendor"],
  marejesho_: ["refund", "return"],
  dhamana_ya: ["warranty", "guarantee"],
  kasoro: ["defective", "faulty"],
  ubora: ["quality", "standards"],
  bei: ["price", "cost"],
  risiti: ["receipt", "proof of payment"],
  malipo_: ["payment", "paid"],
  mapato: ["income", "revenue"],
  kushindwa: ["failure", "default", "breach"],
  faragha_: ["privacy"],
  data: ["data", "personal data"],
  uvujaji_: ["breach", "leak", "data breach"],
  mtandao: ["cyber", "online", "internet"],
  uhalifu: ["crime", "cybercrime"],
  udukuzi: ["hacking", "hack"],
  picha: ["images", "photos"],
  haki_miliki: ["intellectual property"],
  haki_miliki_: ["intellectual property", "copyright"],
  uvumbuzi_: ["invention", "patent"],
  biashara_: ["business", "trade"],
  kampuni_: ["company", "companies"],
  hisa_: ["shares", "shareholding"],
  wakurugenzi: ["directors", "director"],
  wanahisa: ["shareholders", "shareholder"],
  ushirikiano_: ["partnership"],
  mshirika: ["partner", "partnership"],
  leseni_: ["licence", "permit"],
  kibali_cha: ["permit", "licence", "consent"],
  kibali_cha_kazi: ["work permit"],
  kufanya_kazi: ["work", "employment"],
  ujenzi: ["construction", "building"],
  mkataba_wa_ujenzi: ["construction contract"],
  kukodisha_nyumba: ["house rent", "tenancy", "lease"],
  nyumba_ya: ["house", "property"],
  mzazi: ["parent", "guardian"],
  wazazi: ["parents", "guardian"],
  mtoto_: ["child", "children"],
  kulelewa: ["custody", "care"],
  kumlea: ["maintenance", "care"],
  matunzo: ["maintenance", "support"],
  msaada_wa_malezi: ["child maintenance", "child support"],
  talaka_na: ["divorce"],
  ndoa_ya: ["marriage"],
  mali_ya: ["property", "matrimonial property"],
  mali_za: ["property", "assets"],
  mirathi_na: ["succession", "inheritance"],
  wasia: ["will", "testament"],
  mrithi: ["heir", "beneficiary", "inheritance"],
  warithi: ["heirs", "beneficiaries"],
  marehemu: ["deceased", "deceased person"],
  mazishi: ["burial", "funeral"],
  ardhi_na: ["land"],
  kiwanja_: ["plot", "land"],
  shamba_: ["farm", "land"],
  mipaka: ["boundaries", "boundary"],
  umiliki: ["ownership", "title"],
  hati: ["title", "document"],
  hati_ya: ["title deed", "document"],
  hati_ya_ardhi: ["title deed", "land title"],
  usajili_wa: ["registration"],
  wakala_wa: ["agent"],
  benki_: ["bank"],
  mkopo_: ["loan", "credit"],
  wakopeshaji: ["lenders", "lender"],
  riba_: ["interest"],
  ada_za: ["fees", "charges"],
  malipo_ya: ["payment"],
  akaunti_: ["account"],
  bima_ya: ["insurance"],
  madai_ya: ["claim", "claims"],
  fidia_ya_bima: ["insurance compensation", "insurance claim"],
  ajali_ya: ["accident"],
  gari_: ["vehicle", "car"],
  dereva: ["driver"],
  leseni_ya_udereva: ["driving licence", "driving license"],
  trafiki: ["traffic"],
  barabara: ["road", "road safety"],
  usalama_barabarani: ["road safety"],
  kasi: ["speed", "speeding"],
  polisi_barabarani: ["traffic police"],
  uchaguzi_: ["election"],
  wapiga_kura: ["voters", "voter"],
  kura_: ["vote", "votes"],
  kampeni: ["campaign", "campaigning"],
  chama_cha_siasa: ["political party"],
  vyama_vya_siasa: ["political parties"],
  zabuni_: ["tender", "procurement"],
  ununuzi: ["procurement", "purchase"],
  ugavi: ["supply", "procurement"],
  mkataba_wa_serikali: ["government contract", "public procurement"],
  fedha: ["finance", "funds", "money"],
  bajeti: ["budget"],
  ukaguzi: ["audit", "supervision"],
  mkaguzi: ["auditor", "audit"],
  hazina: ["treasury", "finance"],
  mapato_ya: ["revenue", "income"],
  mikopo: ["loans", "borrowing"],
  deni_la: ["debt"],
  kodi_ya: ["tax", "rent"],
  kodi_ya_mapato: ["income tax"],
  kodi_ya_ongezeko: ["value added tax", "vat"],
  vat_: ["vat", "value added tax"],
  mrabaha: ["royalty", "withholding"],
  pingamizi: ["objection", "appeal"],
  rufaa_ya: ["appeal"],
  adhabu: ["penalty", "punishment"],
  faini_: ["fine", "penalty"],
  malipo_ya_kodi: ["tax payment", "tax"],
  marejesho_ya_kodi: ["tax return", "tax refund"],
  mazingira_: ["environment"],
  hali_ya_hewa: ["climate", "climate change"],
  mabadiliko: ["change", "climate change"],
  uhifadhi: ["conservation", "protection"],
  taka: ["waste", "garbage"],
  kelele: ["noise", "noise pollution"],
  hewa: ["air", "air quality"],
  mto: ["river", "water"],
  chemchem: ["spring", "water"],
  umeme: ["electricity", "power"],
  nishati: ["energy"],
  maliasili: ["natural resources"],
  rasilimali: ["resources", "natural resources"],
  madini: ["minerals", "mining"],
  mchanga: ["sand", "sand harvesting"],
  ufugaji: ["grazing", "livestock"],
  mifugo: ["livestock", "grazing"],
  wafugaji: ["herders", "pastoralists"],
  jamii: ["community", "society"],
  kijamii: ["community", "social"],
  ardhi_ya_jamii: ["community land"],
  haki_za: ["rights"],
  haki_za_watoto: ["children's rights", "child rights"],
  haki_za_wanawake: ["women's rights", "gender"],
  wanawake: ["women", "gender"],
  mwanamke: ["woman", "women"],
  jinsia: ["gender", "sex"],
  ukatili: ["violence", "abuse", "gbv"],
  unyanyasaji: ["abuse", "harassment", "violence"],
  ubakaji: ["rape", "defilement"],
  ukatili_wa_kingono: ["sexual violence", "sexual offences"],
  ukatili_wa_kijinsia: ["gender-based violence", "gbv"],
  ukeketaji: ["fgm", "female genital mutilation"],
  mimba_: ["pregnancy"],
  uzazi_wa: ["maternity", "birth"],
  afya_ya: ["health"],
  matibabu_: ["treatment", "medical"],
  hospitali_: ["hospital"],
  daktari: ["doctor", "medical"],
  walemavu_: ["persons with disabilities", "disabled"],
  mlemavu_: ["disabled", "person with disability"],
  ufikivu_: ["accessibility", "access"],
  shule_: ["school"],
  elimu_: ["education"],
  mtaala: ["curriculum", "education"],
  mtihani: ["examination", "exam"],
  ada_ya_shule: ["school fees", "fees"],
  uhamiaji_: ["immigration"],
  uhamisho: ["deportation", "transfer"],
  kufukuzwa_nchini: ["deportation", "removal"],
  makazi: ["residence", "asylum", "refugee"],
  hifadhi: ["protection", "refuge", "asylum"],
  asili: ["origin", "nationality"],
  kuzaliwa: ["birth"],
  kifo: ["death", "deceased"],
  cheti: ["certificate", "document"],
  cheti_cha: ["certificate"],
  kiapo: ["oath", "affidavit"],
  affidavit_: ["affidavit"],
  tamko: ["declaration", "statement"],
  barua: ["letter", "notice"],
  barua_ya: ["letter"],
  notisi: ["notice"],
  taarifa_: ["information", "notice"],
  ombi: ["request", "application"],
  maombi_: ["application", "request"],
  pingamizi_: ["objection", "appeal"],
  usuluhishi_: ["arbitration", "mediation", "conciliation"],
  baraza: ["tribunal", "council", "board"],
  tume: ["commission"],
  mamlaka: ["authority", "agency"],
  wizara: ["ministry"],
  kaunti: ["county", "county government"],
  serikali_: ["government"],
  umma: ["public"],
  wananchi: ["citizens", "public"],
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 2 && !STOPWORDS.has(token))
}

/** Expand Swahili tokens with their English repository equivalents. */
export function expandQuery(text: string): string[] {
  const base = tokenize(text)
  const expanded: string[] = [...base]
  for (const token of base) {
    const direct = SW_EN_EXPANSION[token]
    if (direct) {
      expanded.push(...direct)
      continue
    }
    if (token.length > 5) {
      for (const [key, values] of Object.entries(SW_EN_EXPANSION)) {
        if (key.length > 5 && token.startsWith(key)) {
          expanded.push(...values)
          break
        }
      }
    }
  }
  return expanded
}

interface IndexEntry {
  provision: LegalProvision
  source: LegalSource
  terms: Set<string>
  vector: Map<string, number>
}

function provisionDocumentText(
  provision: LegalProvision,
  source: LegalSource
): string {
  return [
    provision.heading,
    provision.summary,
    provision.contextNote,
    provision.keywords.join(" "),
    source.title,
    source.citation,
  ].join(" ")
}

function buildIndex(): {
  entries: IndexEntry[]
  idf: Map<string, number>
} {
  const entries: IndexEntry[] = []
  const docCounts = new Map<string, number>()

  for (const provision of LEGAL_PROVISIONS) {
    if (
      provision.verificationStatus === "withdrawn" ||
      provision.verificationStatus === "superseded"
    ) {
      continue
    }
    const source = getSourceById(provision.sourceId)
    if (!source) continue
    if (
      source.verificationStatus === "withdrawn" ||
      source.verificationStatus === "superseded"
    ) {
      continue
    }

    const tokens = tokenize(
      provisionDocumentText(provision, source)
    )
    const terms = new Set(tokens)
    for (const term of terms) {
      docCounts.set(term, (docCounts.get(term) ?? 0) + 1)
    }
    entries.push({ provision, source, terms, vector: new Map() })
  }

  const total = entries.length
  const idf = new Map<string, number>()
  for (const [term, count] of docCounts) {
    idf.set(term, Math.log((total + 1) / (count + 1)) + 1)
  }

  for (const entry of entries) {
    const tf = new Map<string, number>()
    for (const term of entry.terms) {
      tf.set(term, (tf.get(term) ?? 0) + 1)
    }
    let norm = 0
    for (const [term, count] of tf) {
      const weight = (1 + Math.log(count)) * (idf.get(term) ?? 1)
      entry.vector.set(term, weight)
      norm += weight * weight
    }
    norm = Math.sqrt(norm) || 1
    for (const [term, weight] of entry.vector) {
      entry.vector.set(term, weight / norm)
    }
  }

  return { entries, idf }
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

/**
 * Vector + keyword search over the verified repository.
 * Returns the top `topK` provisions by combined score (results with a
 * combined score of 0 are omitted).
 */
export function searchProvisions(
  query: string,
  topK = 4
): VectorSearchHit[] {
  const terms = expandQuery(query)
  if (terms.length === 0) return []

  const termSet = new Set(terms)
  const tf = new Map<string, number>()
  for (const term of terms) {
    tf.set(term, (tf.get(term) ?? 0) + 1)
  }
  let norm = 0
  const queryVector = new Map<string, number>()
  for (const [term, count] of tf) {
    const weight = (1 + Math.log(count)) * (INDEX.idf.get(term) ?? 1)
    queryVector.set(term, weight)
    norm += weight * weight
  }
  norm = Math.sqrt(norm) || 1
  for (const [term, weight] of queryVector) {
    queryVector.set(term, weight / norm)
  }

  const hits: VectorSearchHit[] = []
  for (const entry of INDEX.entries) {
    const cosine = cosineSimilarity(queryVector, entry.vector)
    const matchedTerms = [...termSet].filter((term) => entry.terms.has(term))
    const keywordScore = matchedTerms.length / termSet.size
    const score = 0.6 * cosine + 0.4 * keywordScore
    if (score <= 0.02) continue
    hits.push({
      provision: entry.provision,
      source: entry.source,
      cosine,
      keywordScore,
      score,
      matchedTerms,
    })
  }

  hits.sort((a, b) => b.score - a.score)
  return hits.slice(0, topK)
}

/** Repository size — useful for tests and diagnostics. */
export const VECTOR_INDEX_SIZE = INDEX.entries.length
