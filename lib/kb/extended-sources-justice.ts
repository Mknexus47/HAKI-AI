import type { LegalProvision, LegalSource } from "../legal-sources"
import { mkProvisionGroup, mkSource, type ProvisionSpec, type SourceSpec } from "./extended-support"

type Spec = SourceSpec & { provisions: Omit<ProvisionSpec, "sourceId">[] }

const SPECS: Spec[] = [
  {
    id: "penal-code",
    title: "Penal Code",
    citation: "Cap. 63",
    publicationDetails: "Penal Code (Cap. 63), Laws of Kenya; revised edition incorporating amendments as shown on Kenya Law.",
    effectiveDate: "1930-08-01",
    path: "/1930/10",
    topicIds: ["criminal-law"],
    provisions: [
      { id: "penal-s203-murder", section: "Section 203", heading: "Murder", summary: "Defines murder as unlawfully causing the death of another person with malice aforethought and prescribes the penalty.", keywords: ["murder", "kill", "death", "mauaji", "malice aforethought"] },
      { id: "penal-s251-assault", section: "Section 251", heading: "Assault causing actual bodily harm", summary: "Creates the offence of assault occasioning actual bodily harm and provides for punishment.", keywords: ["assault", "beat", "bodily harm", "kupiga", "mashambulizi"] },
      { id: "penal-s268-theft", section: "Section 268", heading: "Theft", summary: "Defines theft as dishonestly appropriating or converting property belonging to another with intent to deprive the owner permanently.", keywords: ["theft", "steal", "wizi", "stolen", "property"] },
      { id: "penal-s295-robbery", section: "Section 295", heading: "Robbery", summary: "Defines robbery as stealing anything, using or threatening force to obtain or retain it, and provides penalties including with violence.", keywords: ["robbery", "thief", "force", "wizi wa nguvu", "kupora"] },
      { id: "penal-s312-false-pretence", section: "Section 312", heading: "Obtaining by false pretences", summary: "Creates the offence of obtaining money or property by false pretences and related fraud offences.", keywords: ["fraud", "scam", "false pretences", "utapeli", "con"] },
    ],
  },
  {
    id: "criminal-procedure-code",
    title: "Criminal Procedure Code",
    citation: "Cap. 75",
    publicationDetails: "Criminal Procedure Code (Cap. 75), Laws of Kenya; revised edition as published on Kenya Law.",
    effectiveDate: "1930-08-01",
    path: "/1930/11",
    topicIds: ["criminal-law"],
    provisions: [
      { id: "cpc-s29-arrest", section: "Section 29", heading: "Arrest without warrant", summary: "Sets out when a police officer may arrest a person without a warrant and the general power to arrest in respect of offences.", keywords: ["arrest", "kukamatwa", "police", "warrant", "without warrant"] },
      { id: "cpc-s36-production", section: "Section 36", heading: "Person arrested to be taken before magistrate", summary: "Requires a person arrested to be brought before a magistrate promptly and sets time limits for production in court.", keywords: ["arrest", "court", "magistrate", "24 hours", "mahakama", "kupelekwa mahakamani"] },
      { id: "cpc-s123-bail", section: "Section 123", heading: "Bail in certain cases", summary: "Governs the grant of bail and conditions in criminal proceedings, subject to the Constitution's bail provisions.", keywords: ["bail", "bond", "dhamana", "release", "custody"] },
      { id: "cpc-s347-appeals", section: "Section 347", heading: "Appeals to the High Court", summary: "Provides for appeals from convictions and sentences in subordinate courts to the High Court and the procedure for filing them.", keywords: ["appeal", "conviction", "sentence", "rufaa", "hukumu"] },
    ],
  },
  {
    id: "evidence-act",
    title: "Evidence Act",
    citation: "Cap. 80",
    publicationDetails: "Evidence Act (Cap. 80), Laws of Kenya; revised edition as published on Kenya Law.",
    effectiveDate: "1963-12-13",
    path: "/1963/46",
    topicIds: ["criminal-law", "civil-law"],
    provisions: [
      { id: "evidence-s25-confessions", section: "Section 25", heading: "Confession defined and admissibility", summary: "Defines a confession and sets limits on when confessions are admissible, including where obtained by inducement, threat or promise.", keywords: ["confession", "admission", "kukiri", "police statement", "coercion"] },
      { id: "evidence-s107-burden", section: "Section 107", heading: "Burden of proof", summary: "Places the burden of proof on the person who asserts a fact and requires the prosecution in criminal cases to prove guilt beyond reasonable doubt.", keywords: ["burden of proof", "prove", "ushahidi", "proof", "beyond reasonable doubt"] },
      { id: "evidence-s108-burden-particular", section: "Section 108", heading: "Burden of proving particular fact", summary: "Provides that a person who wishes the court to believe a particular fact must prove it unless the law places the burden elsewhere.", keywords: ["burden", "particular fact", "evidence", "ushahidi"] },
      { id: "evidence-s143-proof-facts", section: "Section 143", heading: "Evidence of facts in issue", summary: "Confirms that facts in issue and relevant facts may be proved by oral, documentary or other evidence as the Act allows.", keywords: ["facts in issue", "documentary evidence", "witness", "hati", "shahidi"] },
    ],
  },
  {
    id: "civil-procedure-act",
    title: "Civil Procedure Act",
    citation: "Cap. 21",
    publicationDetails: "Civil Procedure Act (Cap. 21), Laws of Kenya; revised edition as published on Kenya Law.",
    effectiveDate: "1924-01-01",
    path: "/1924/3",
    topicIds: ["civil-law", "contract-law", "consumer-protection"],
    provisions: [
      { id: "cpa-s3-jurisdiction", section: "Section 3", heading: "Jurisdiction of courts", summary: "Provides that civil courts have jurisdiction to try suits of a civil nature subject to limitations and the Constitution.", keywords: ["jurisdiction", "civil suit", "mahakama", "lawsuit", "claim"] },
      { id: "cpa-s27-costs", section: "Section 27", heading: "Costs", summary: "Provides that costs follow the event unless the court orders otherwise, giving the court discretion over costs of a suit.", keywords: ["costs", "fees", "court costs", "gharama", "gharama za kesi"] },
      { id: "cpa-order10-default", section: "Order 10", heading: "Notice to enter appearance and default judgment", summary: "Sets out the procedure for serving summons, entering appearance and obtaining default judgment where a defendant fails to respond.", keywords: ["summons", "default judgment", "notice", "appearance", "hukumu ya default"] },
      { id: "cpa-order21-judgment", section: "Order 21", heading: "Judgment and decree", summary: "Governs the content, signing and enforcement of judgments and decrees in civil proceedings.", keywords: ["judgment", "decree", "enforcement", "hukumu", "amri ya mahakama"] },
      { id: "cpa-order42-appeals", section: "Order 42", heading: "Appeals", summary: "Sets out procedure for appeals from subordinate courts and other courts in civil matters, including timelines.", keywords: ["appeal", "civil appeal", "rufaa", "deadline", "muda"] },
    ],
  },
  {
    id: "limitation-of-actions-act",
    title: "Limitation of Actions Act",
    citation: "Cap. 22",
    publicationDetails: "Limitation of Actions Act (Cap. 22), Laws of Kenya; revised edition as published on Kenya Law.",
    effectiveDate: "1968-08-01",
    path: "/1968/21",
    topicIds: ["civil-law", "contract-law", "land-property", "banking-finance"],
    provisions: [
      { id: "limitation-s4-contract-tort", section: "Section 4", heading: "Actions of contract and tort", summary: "Limits actions founded on contract to six years and actions founded on tort to three years from the date the cause of action accrued, subject to exceptions.", keywords: ["limitation", "six years", "three years", "contract", "tort", "deadline", "kikomo cha muda"] },
      { id: "limitation-s7-land", section: "Section 7", heading: "Actions to recover land", summary: "Limits actions to recover land to twelve years from the date the right of action accrued.", keywords: ["land", "recover land", "twelve years", "adverse possession", "ardhi", "miaka kumi na miwili"] },
      { id: "limitation-s22-accrual", section: "Section 22", heading: "Accrual of right of action", summary: "Explains when the right of action is treated as having accrued, including in relation to interests in land and successive interests.", keywords: ["accrual", "cause of action", "land", "right of action"] },
      { id: "limitation-s26-disability", section: "Section 26", heading: "Extension for disability", summary: "Allows extension of the limitation period where the person entitled to sue was under a disability such as infancy or unsound mind.", keywords: ["disability", "extension", "minor", "infancy", "unsound mind", "kuongeza muda"] },
      { id: "limitation-s27-fraud", section: "Section 27", heading: "Extension in case of fraud or mistake", summary: "Provides for postponement of limitation where the action is based on fraud, mistake or facts deliberately concealed from the plaintiff.", keywords: ["fraud", "mistake", "concealment", "extension", "udanganyifu"] },
    ],
  },
  {
    id: "arbitration-act-1995",
    title: "Arbitration Act, 1995",
    citation: "Act No. 4 of 1995",
    publicationDetails: "Arbitration Act, 1995 (No. 4 of 1995), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "1996-01-01",
    path: "/1995/4",
    topicIds: ["adr", "contract-law", "business-corporate"],
    provisions: [
      { id: "arb-s7-stay", section: "Section 7", heading: "Stay of legal proceedings", summary: "Allows a court to stay legal proceedings where the parties have agreed in writing to submit the dispute to arbitration.", keywords: ["arbitration", "stay", "court", "dispute", "usuluhishi"] },
      { id: "arb-s35-setting-aside", section: "Section 35", heading: "Setting aside arbitral award", summary: "Sets out limited grounds on which a court may set aside an arbitral award, including incapacity, invalid agreement and serious procedural irregularity.", keywords: ["arbitral award", "set aside", "appeal", "usuluhishi", "award"] },
      { id: "arb-s36-enforcement", section: "Section 36", heading: "Recognition and enforcement of awards", summary: "Provides for recognition and enforcement of domestic and foreign arbitral awards as if they were court decrees.", keywords: ["enforcement", "award", "recognition", "debt", "recognition of award"] },
      { id: "arb-s39-appeal", section: "Section 39", heading: "Appeal on question of law", summary: "Permits an appeal to the Court of Appeal on a question of law arising from an arbitration decision in limited circumstances.", keywords: ["appeal", "question of law", "Court of Appeal", "rufaa"] },
    ],
  },
  {
    id: "elections-act-2011",
    title: "Elections Act, 2011",
    citation: "Act No. 24 of 2011",
    publicationDetails: "Elections Act, 2011 (No. 24 of 2011), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2011-09-05",
    path: "/2011/24",
    topicIds: ["electoral-law"],
    provisions: [
      { id: "elections-voter-registration", section: "Voter registration provisions", heading: "Registration of voters", summary: "Sets out the register of voters and procedures for voter registration and updating the register through the IEBC.", keywords: ["voter", "registration", "register", "usajili wa wapiga kura", "iebc", "kura"] },
      { id: "elections-nominations", section: "Nomination provisions", heading: "Nomination of candidates", summary: "Regulates nomination of candidates for elections and party nominations, including required documents and timelines.", keywords: ["nomination", "candidate", "mgombea", "uteuzi", "election"] },
      { id: "elections-petitions", section: "Election petitions and disputes", heading: "Election petitions", summary: "Provides procedures and strict timelines for presenting election petitions and challenging election results.", keywords: ["election petition", "dispute", "result", "kesi ya uchaguzi", "uchaguzi", "deadline"] },
      { id: "elections-offences", section: "Election offences", heading: "Election offences and penalties", summary: "Creates election offences such as bribery, undue influence and illegal campaigning and provides for penalties.", keywords: ["election offence", "bribery", "campaign", "uchaguzi", "rushwa", "adhabu"] },
    ],
  },
  {
    id: "iebc-act-2011",
    title: "Independent Electoral and Boundaries Commission Act, 2011",
    citation: "Act No. 9 of 2011",
    publicationDetails: "Independent Electoral and Boundaries Commission Act, 2011 (No. 9 of 2011), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2011-08-29",
    path: "/2011/9",
    topicIds: ["electoral-law"],
    provisions: [
      { id: "iebc-functions", section: "Section 4", heading: "Functions of the Commission", summary: "Sets out the IEBC's functions, including conducting elections and referenda, voter registration and delimitation of boundaries.", keywords: ["iebc", "functions", "elections", "referendum", "boundaries", "uchaguzi"] },
      { id: "iebc-independence", section: "Independence of the Commission", heading: "Independence and impartiality", summary: "Requires the Commission to be independent and not subject to direction from any person or authority in performing its functions.", keywords: ["iebc", "independence", "impartial", "commission"] },
      { id: "iebc-complaints", section: "Complaints and disputes", heading: "Complaints to the Commission", summary: "Provides mechanisms for complaints about voter registration, nominations and electoral processes to the Commission.", keywords: ["complaint", "iebc", "voter", "nomination", "malalamiko"] },
    ],
  },
  {
    id: "political-parties-act-2011",
    title: "Political Parties Act, 2011",
    citation: "Act No. 11 of 2011",
    publicationDetails: "Political Parties Act, 2011 (No. 11 of 2011), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2011-09-05",
    path: "/2011/11",
    topicIds: ["electoral-law"],
    provisions: [
      { id: "ppa-registration", section: "Registration of political parties", heading: "Registration and regulation of parties", summary: "Sets requirements for registration, membership and governance of political parties and the role of the Registrar of Political Parties.", keywords: ["political party", "registration", "chama cha siasa", "usajili", "membership"] },
      { id: "ppa-ppdt", section: "Section 39", heading: "Political Parties Disputes Tribunal", summary: "Establishes the Political Parties Disputes Tribunal to determine disputes between party members, parties and coalitions.", keywords: ["ppdt", "dispute", "tribunal", "party", "mgogoro wa chama", "baraza"] },
      { id: "ppa-funding", section: "Political parties fund", heading: "Funding and accountability", summary: "Governs public funding of political parties and requires transparency and accountability in party finances.", keywords: ["party funding", "fund", "financing", "ufadhili", "chama", "accountability"] },
      { id: "ppa-nominations", section: "Party nominations and coalitions", heading: "Nominations and coalitions", summary: "Regulates party nomination rules, coalitions and pre-election agreements among political parties.", keywords: ["nomination", "coalition", "party rules", "uteuzi", "muungano"] },
    ],
  },
  {
    id: "public-finance-management-act-2012",
    title: "Public Financial Management Act, 2012",
    citation: "Act No. 18 of 2012",
    publicationDetails: "Public Financial Management Act, 2012 (No. 18 of 2012), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2012-08-24",
    path: "/2012/18",
    topicIds: ["public-finance", "public-procurement"],
    provisions: [
      { id: "pfm-budget-process", section: "Budget preparation and approval", heading: "Annual budget process", summary: "Sets the framework for preparing, approving and executing national and county budgets consistent with the Constitution.", keywords: ["budget", "bajeti", "planning", "expenditure", "finance"] },
      { id: "pfm-accounting-officers", section: "Accounting officers", heading: "Accounting officers and expenditure control", summary: "Assigns responsibility to accounting officers for lawful, effective and efficient use of public resources.", keywords: ["accounting officer", "expenditure", "public money", "matumizi", "fedha za umma"] },
      { id: "pfm-public-participation", section: "Public participation", heading: "Public participation in budget process", summary: "Requires public participation in the budget process at national and county levels.", keywords: ["public participation", "budget", "ushiriki wa umma", "bajeti"] },
      { id: "pfm-audit-reporting", section: "Audit and reporting", heading: "Accounts, audit and reporting", summary: "Requires public entities to keep proper accounts, prepare financial reports and submit them for audit by the Auditor-General.", keywords: ["audit", "accounts", "reporting", "ukaguzi", "ripoti", "auditor general"] },
    ],
  },
  {
    id: "public-procurement-act-2015",
    title: "Public Procurement and Asset Disposal Act, 2015",
    citation: "Act No. 33 of 2015",
    publicationDetails: "Public Procurement and Asset Disposal Act, 2015 (No. 33 of 2015), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2016-01-07",
    path: "/2015/33",
    topicIds: ["public-procurement", "public-finance"],
    provisions: [
      { id: "procurement-methods", section: "Procurement methods and thresholds", heading: "Methods of procurement", summary: "Sets out permitted procurement methods such as open tendering, restricted tendering, request for proposals and direct procurement, and their conditions.", keywords: ["tender", "procurement method", "zabuni", "ununuzi", "threshold", "direct procurement"] },
      { id: "procurement-tender-process", section: "Tendering and evaluation", heading: "Tender process and evaluation", summary: "Requires transparent tender preparation, advertising, submission, opening and evaluation according to the Act and regulations.", keywords: ["tender", "bid", "evaluation", "zabuni", "wasambazaji", "bid opening"] },
      { id: "procurement-review", section: "Procurement review mechanism", heading: "Review of procurement decisions", summary: "Allows aggrieved tenderers to seek administrative review of procurement decisions and sets timelines for review.", keywords: ["procurement review", "appeal", "tender dispute", "mapitio", "kupinga zabuni"] },
      { id: "procurement-asset-disposal", section: "Asset disposal", heading: "Disposal of public assets", summary: "Governs disposal of public assets through transparent methods such as public auction, competitive bidding or transfer to other public entities.", keywords: ["asset disposal", "auction", "public assets", "uuzaji wa mali", "mnada"] },
    ],
  },
]

export const JUSTICE_SOURCES: LegalSource[] = SPECS.map((spec) => mkSource(spec))

export const JUSTICE_PROVISIONS: LegalProvision[] = SPECS.flatMap((spec) => {
  const source = JUSTICE_SOURCES.find((item) => item.id === spec.id) as LegalSource
  return mkProvisionGroup(source, spec.provisions)
})
