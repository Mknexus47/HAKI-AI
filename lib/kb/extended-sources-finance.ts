import type { LegalProvision, LegalSource } from "../legal-sources"
import { mkProvisionGroup, mkSource, type ProvisionSpec, type SourceSpec } from "./extended-support"

type Spec = SourceSpec & { provisions: Omit<ProvisionSpec, "sourceId">[] }

const SPECS: Spec[] = [
  {
    id: "income-tax-act",
    title: "Income Tax Act",
    citation: "Cap. 470",
    publicationDetails: "Income Tax Act (Cap. 470), Laws of Kenya; revised edition incorporating amendments as published on Kenya Law.",
    effectiveDate: "1974-01-01",
    path: "/1973/16",
    topicIds: ["tax-law", "business-corporate"],
    provisions: [
      { id: "income-tax-charge", section: "Section 3", heading: "Charge of tax", summary: "Imposes income tax on taxable income of residents and non-residents in accordance with the Act and prescribes the rates.", keywords: ["income tax", "charge", "kodi ya mapato", "taxable income", "resident", "non-resident"] },
      { id: "income-tax-employment", section: "Employment income and PAYE", heading: "Employment income and PAYE", summary: "Governs taxation of employment income, benefits and PAYE withholding obligations of employers.", keywords: ["paye", "employment income", "salary", "mshahara", "withholding", "employer", "kodi ya ajira"] },
      { id: "income-tax-business", section: "Business and rental income", heading: "Business profits and rental income", summary: "Provides for taxation of business profits, rental income, turnover tax and deductions allowed in computing taxable income.", keywords: ["business income", "rental income", "turnover tax", "kodi ya pango", "expenses", "deductions", "profit"] },
      { id: "income-tax-returns", section: "Returns and assessments", heading: "Returns, assessments and payment", summary: "Requires taxpayers to file returns and pay tax as assessed, and sets out procedures for assessments by the Commissioner.", keywords: ["tax return", "assessment", "payment", "deadline", "marejesho ya kodi", "tathmini", "kra"] },
    ],
  },
  {
    id: "value-added-tax-act",
    title: "Value Added Tax Act, 2013",
    citation: "Act No. 35 of 2013",
    publicationDetails: "Value Added Tax Act, 2013 (No. 35 of 2013), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2013-09-02",
    path: "/2013/35",
    topicIds: ["tax-law", "business-corporate", "consumer-protection"],
    provisions: [
      { id: "vat-charge", section: "Section 5", heading: "Charge to tax", summary: "Imposes VAT on taxable supplies made in Kenya and on importation of taxable goods and services at the rate specified in the Act.", keywords: ["vat", "taxable supply", "import", "charge", "kodi ya ongezeko la thamani", "16 percent"] },
      { id: "vat-registration", section: "Registration and invoicing", heading: "Registration and tax invoices", summary: "Sets the threshold and procedure for VAT registration and requires registered persons to issue tax invoices and keep records.", keywords: ["vat registration", "tax invoice", "record keeping", "usajili wa vat", "ankara"] },
      { id: "vat-exemptions", section: "Exemptions and zero-rating", heading: "Exempt and zero-rated supplies", summary: "Lists supplies that are exempt from VAT or zero-rated under the Act and regulations.", keywords: ["exempt", "zero-rated", "vat", "food", "medicine", "msamaha wa vat"] },
      { id: "vat-returns", section: "Returns and refunds", heading: "VAT returns and refunds", summary: "Requires VAT returns to be filed and tax paid by the due date and sets conditions for VAT refunds.", keywords: ["vat return", "refund", "filing", "marejesho ya vat", "marejesho ya kodi", "credit"] },
    ],
  },
  {
    id: "tax-procedures-act",
    title: "Tax Procedures Act, 2015",
    citation: "Act No. 29 of 2015",
    publicationDetails: "Tax Procedures Act, 2015 (No. 29 of 2015), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2016-01-01",
    path: "/2015/29",
    topicIds: ["tax-law", "business-corporate"],
    provisions: [
      { id: "tpa-returns", section: "Tax returns and record keeping", heading: "Returns and records", summary: "Sets rules for filing tax returns, records to be kept and the consequences of failing to file or keep records.", keywords: ["tax return", "records", "filing", "marejesho", "kumbukumbu", "kra", "taxpayer"] },
      { id: "tpa-assessments", section: "Assessments and audits", heading: "Assessments and tax audits", summary: "Empowers the Commissioner to issue assessments, conduct audits and demand information, subject to notice and procedural safeguards.", keywords: ["assessment", "audit", "tax audit", "tathmini", "ukaguzi wa kodi", "kra"] },
      { id: "tpa-objections", section: "Objections and appeals", heading: "Objections and appeals", summary: "Sets the procedure and time limits for objecting to a tax decision and appealing to the Tax Appeals Tribunal.", keywords: ["objection", "appeal", "tax tribunal", "pingamizi", "rufaa", "baraza la kodi", "30 days"] },
      { id: "tpa-penalties", section: "Penalties and interest", heading: "Penalties, interest and recovery", summary: "Provides for penalties and interest for late payment or non-compliance and for recovery of unpaid tax.", keywords: ["penalty", "interest", "late payment", "adhabu", "riba", "recovery", "tax debt"] },
    ],
  },
  {
    id: "banking-act",
    title: "Banking Act",
    citation: "Cap. 488",
    publicationDetails: "Banking Act (Cap. 488), Laws of Kenya; revised edition incorporating amendments as published on Kenya Law.",
    effectiveDate: "1989-11-01",
    path: "/1989/9",
    topicIds: ["banking-finance"],
    provisions: [
      { id: "banking-licensing", section: "Licensing of banks", heading: "Licensing and regulation of banks", summary: "Requires banks to be licensed by the Central Bank and sets capital, governance and supervisory requirements.", keywords: ["bank licence", "banking", "cbk", "benki", "leseni", "regulation"] },
      { id: "banking-deposits", section: "Customer deposits and confidentiality", heading: "Deposits and customer confidentiality", summary: "Protects customer deposits and imposes confidentiality duties on banks, subject to lawful disclosure exceptions.", keywords: ["deposit", "confidentiality", "bank account", "akaunti", "amana", "faragha ya benki"] },
      { id: "banking-charges", section: "Charges and interest", heading: "Interest, charges and disclosure", summary: "Empowers the Central Bank to regulate interest rates, fees and charges and requires transparency to customers.", keywords: ["interest", "bank charges", "fees", "riba", "gharama za benki", "disclosure"] },
      { id: "banking-complaints", section: "Supervision and complaints", heading: "Supervision and customer complaints", summary: "Provides for Central Bank supervision of banks and handling of customer complaints against banks.", keywords: ["complaint", "supervision", "cbk", "malalamiko", "benki", "customer"] },
    ],
  },
  {
    id: "central-bank-of-kenya-act",
    title: "Central Bank of Kenya Act",
    citation: "Cap. 491",
    publicationDetails: "Central Bank of Kenya Act (Cap. 491), Laws of Kenya; revised edition incorporating amendments as published on Kenya Law.",
    effectiveDate: "1966-03-24",
    path: "/1966/15",
    topicIds: ["banking-finance"],
    provisions: [
      { id: "cbk-functions", section: "Functions of the Central Bank", heading: "Mandate of the Central Bank", summary: "Sets out the Central Bank's functions, including formulating monetary policy, issuing currency and fostering the financial system.", keywords: ["central bank", "cbk", "benki kuu", "monetary policy", "currency", "financial system"] },
      { id: "cbk-regulation", section: "Regulation of financial institutions", heading: "Regulation and supervision", summary: "Empowers the Central Bank to regulate and supervise banks and financial institutions and to protect financial stability.", keywords: ["regulation", "supervision", "bank", "financial institution", "udhibiti", "cbk"] },
      { id: "cbk-payments", section: "Payment systems", heading: "Payment, clearing and settlement systems", summary: "Provides for oversight of payment and settlement systems, including mobile money and electronic payments.", keywords: ["payment system", "mobile money", "m-pesa", "electronic payment", "malipo", "settlement"] },
    ],
  },
  {
    id: "insurance-act",
    title: "Insurance Act",
    citation: "Cap. 487",
    publicationDetails: "Insurance Act (Cap. 487), Laws of Kenya; revised edition incorporating amendments as published on Kenya Law.",
    effectiveDate: "1986-01-01",
    path: "/1985/1",
    topicIds: ["insurance", "consumer-protection"],
    provisions: [
      { id: "insurance-licensing", section: "Licensing of insurers", heading: "Licensing and supervision of insurers", summary: "Requires insurers, brokers and agents to be licensed and supervised by the Insurance Regulatory Authority.", keywords: ["insurance licence", "insurer", "broker", "agent", "ira", "bima", "leseni"] },
      { id: "insurance-policies", section: "Insurance policies", heading: "Policy terms and disclosures", summary: "Regulates insurance policy contents, disclosures, cooling-off rights and the duties of insurers and policyholders.", keywords: ["policy", "insurance cover", "disclosure", "sera ya bima", "masharti", "premium"] },
      { id: "insurance-claims", section: "Claims and settlement", heading: "Claims handling and settlement", summary: "Requires insurers to handle claims fairly and promptly and sets rules on claim payments and repudiation.", keywords: ["claim", "settlement", "repudiation", "dai la bima", "malipo ya bima", "compensation"] },
      { id: "insurance-complaints", section: "Policyholder protection", heading: "Complaints and policyholder protection", summary: "Provides for complaints to the insurer and the Insurance Regulatory Authority and for protection of policyholders.", keywords: ["complaint", "policyholder", "ira", "malalamiko", "mteja wa bima", "consumer"] },
    ],
  },
  {
    id: "insurance-motor-third-party-act",
    title: "Insurance (Motor Vehicles Third Party Risks) Act",
    citation: "Cap. 405",
    publicationDetails: "Insurance (Motor Vehicles Third Party Risks) Act (Cap. 405), Laws of Kenya; revised edition as published on Kenya Law.",
    effectiveDate: "1945-12-01",
    path: "/1945/12",
    topicIds: ["insurance", "traffic-road-safety"],
    provisions: [
      { id: "motor-insurance-compulsory", section: "Compulsory third-party insurance", heading: "Requirement for third-party cover", summary: "Makes it an offence to use a motor vehicle on a road without a valid policy of insurance covering third-party risks.", keywords: ["third party insurance", "motor insurance", "compulsory", "bima ya gari", "gari", "road"] },
      { id: "motor-insurance-certificate", section: "Certificate of insurance", heading: "Certificate and proof of cover", summary: "Requires an insurer to issue a certificate of insurance and provides for proof of cover and inspection by police.", keywords: ["certificate of insurance", "proof", "police", "hati ya bima", "cheti", "inspection"] },
      { id: "motor-insurance-claims", section: "Claims by third parties", heading: "Third-party claims against insurers", summary: "Allows persons injured or whose property is damaged to claim directly against the insurer of the responsible vehicle, subject to policy limits and exclusions.", keywords: ["accident claim", "third party", "injury", "property damage", "ajali", "fidia", "madai ya bima"] },
      { id: "motor-insurance-liability", section: "Insurer liability and exceptions", heading: "Liability of insurers and exceptions", summary: "Sets the liability of insurers for judgments against insured persons and identifies limited exceptions and policy conditions.", keywords: ["insurer liability", "judgment", "exclusion", "dhima ya bima", "exception"] },
    ],
  },
  {
    id: "copyright-act",
    title: "Copyright Act, 2001",
    citation: "Act No. 12 of 2001",
    publicationDetails: "Copyright Act, 2001 (No. 12 of 2001), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2001-08-30",
    path: "/2001/12",
    topicIds: ["intellectual-property"],
    provisions: [
      { id: "copyright-works", section: "Protected works", heading: "Works eligible for copyright", summary: "Protects original literary, musical, artistic, audio-visual, sound recording and broadcast works and computer programs.", keywords: ["copyright", "work", "music", "book", "film", "software", "hakimiliki", "muziki", "kitabu"] },
      { id: "copyright-ownership", section: "Ownership and rights", heading: "Ownership and exclusive rights", summary: "Sets out who owns copyright, including works created in employment, and the exclusive rights of the owner.", keywords: ["ownership", "author", "exclusive rights", "umiliki", "mwandishi", "kazi"] },
      { id: "copyright-infringement", section: "Infringement and remedies", heading: "Infringement of copyright", summary: "Defines copyright infringement and provides for remedies including damages, injunction and delivery up of infringing copies.", keywords: ["infringement", "piracy", "copying", "ukiukaji", "nakala", "remedies", "damages"] },
      { id: "copyright-licensing", section: "Licensing and royalty", heading: "Licensing and royalty collection", summary: "Provides for licensing of copyright works, collection of royalties by collecting societies and registration with the Kenya Copyright Board.", keywords: ["licence", "royalty", "collecting society", "kecobo", "leseni", "mrabaha"] },
    ],
  },
  {
    id: "trade-marks-act",
    title: "Trade Marks Act",
    citation: "Cap. 506",
    publicationDetails: "Trade Marks Act (Cap. 506), Laws of Kenya; revised edition as published on Kenya Law.",
    effectiveDate: "1957-01-01",
    path: "/1955/51",
    topicIds: ["intellectual-property"],
    provisions: [
      { id: "trademark-registration", section: "Registration of trade marks", heading: "Registration of trade marks", summary: "Sets requirements and procedure for registering trade marks, service marks and certification marks with the Registrar.", keywords: ["trademark", "trade mark", "registration", "brand", "logo", "chapa ya biashara", "usajili"] },
      { id: "trademark-rights", section: "Rights of registered proprietor", heading: "Exclusive rights", summary: "Gives the registered proprietor exclusive rights to use the trade mark in relation to the goods or services for which it is registered.", keywords: ["exclusive rights", "proprietor", "brand owner", "haki za chapa", "trademark"] },
      { id: "trademark-infringement", section: "Infringement and passing off", heading: "Infringement and passing off", summary: "Provides remedies for infringement of a registered trade mark and for passing off, including injunctions and damages.", keywords: ["infringement", "passing off", "counterfeit", "ukiukaji", "bidhaa bandia", "remedies"] },
      { id: "trademark-opposition", section: "Opposition and renewal", heading: "Opposition, renewal and removal", summary: "Sets procedures for opposing registration, renewing a trade mark and applying for removal for non-use.", keywords: ["opposition", "renewal", "removal", "upinzani", "kuhuisha", "trademark"] },
    ],
  },
  {
    id: "industrial-property-act",
    title: "Industrial Property Act, 2001",
    citation: "Act No. 3 of 2001",
    publicationDetails: "Industrial Property Act, 2001 (No. 3 of 2001), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2002-07-01",
    path: "/2001/3",
    topicIds: ["intellectual-property"],
    provisions: [
      { id: "industrial-patents", section: "Patents", heading: "Patentable inventions", summary: "Defines patentable inventions and sets the conditions for granting a patent, including novelty, inventive step and industrial application.", keywords: ["patent", "invention", "hataza", "uvumbuzi", "novelty", "kipi"] },
      { id: "industrial-utility-models", section: "Utility models and industrial designs", heading: "Utility models and industrial designs", summary: "Provides for registration and protection of utility models and industrial designs.", keywords: ["utility model", "industrial design", "design registration", "muundo", "kipi"] },
      { id: "industrial-rights", section: "Rights of patentee", heading: "Rights of the patentee", summary: "Grants the patentee exclusive rights to exploit the invention and to prevent third parties from doing so without consent.", keywords: ["patent rights", "exclusive", "exploit", "haki za hataza", "licence"] },
      { id: "industrial-infringement", section: "Infringement and enforcement", heading: "Infringement and remedies", summary: "Provides remedies for infringement of industrial property rights, including injunctions and damages, and sets enforcement procedures.", keywords: ["infringement", "enforcement", "counterfeit", "ukiukaji", "remedies", "kipi"] },
    ],
  },
]

export const FINANCE_SOURCES: LegalSource[] = SPECS.map((spec) => mkSource(spec))

export const FINANCE_PROVISIONS: LegalProvision[] = SPECS.flatMap((spec) => {
  const source = FINANCE_SOURCES.find((item) => item.id === spec.id) as LegalSource
  return mkProvisionGroup(source, spec.provisions)
})
