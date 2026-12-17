import type { LegalTopic } from "./taxonomy-types"

export const COMMERCE_TOPICS: LegalTopic[] = [
  {
    id: "business-corporate",
    name: { en: "Business, Companies & Partnerships", sw: "Biashara, Kampuni na Ushirikiano" },
    description: {
      en: "Company formation, directors and shareholders, partnerships, business contracts, buying and selling goods, and commercial dispute resolution.",
      sw: "Kuanzisha kampuni, wakurugenzi na wanahisa, ushirikiano, mikataba ya biashara, kununua na kuuza bidhaa, na utatuzi wa migogoro ya kibiashara.",
    },
    keywords: [
      "business", "company", "companies", "partnership", "shareholder", "director",
      "incorporation", "registration", "shares", "startup", "sole proprietor",
      "business name", "brela", "commercial", "merger", "dividend", "board",
      "biashara", "kampuni", "ushirikiano", "hisa", "mkurugenzi", "umiliki",
      "usajili wa kampuni", "mjasiriamali", "mkataba wa biashara", "franchise",
      "supplier", "distributor", "agency", "joint venture", "partnership agreement",
      "memorandum", "articles of association", "business registration",
    ],
    sourceIds: [
      "companies-act-2015", "partnerships-act-2012", "sale-of-goods-act",
      "law-of-contract-act", "arbitration-act-1995", "constitution-ke-2010",
    ],
    guide: {
      overview: {
        en: "The Companies Act, 2015 governs company formation and management, the Partnerships Act, 2012 governs partnerships, and the Sale of Goods Act and Law of Contract Act set rules for commercial transactions. Commercial disputes are often resolved by arbitration or the Commercial and Tax Division of the High Court.",
        sw: "Sheria ya Kampuni ya 2015 inatawala uundaji na usimamizi wa kampuni, Sheria ya Ushirikiano ya 2012 inatawala ushirikiano, na Sheria ya Mauzo ya Bidhaa na Sheria ya Mikataba zinaweka kanuni za biashara. Migogoro ya kibiashara mara nyingi hutatuliwa kwa usuluhishi au Kitengo cha Biashara na Kodi cha Mahakama Kuu.",
      },
      rights: {
        en: [
          "A company is a separate legal person; directors owe duties to the company and shareholders have rights to information, dividends and fair treatment.",
          "A partnership is governed by the partnership agreement, and partners are generally jointly liable for the firm's debts.",
          "Buyers are entitled to goods that match their description and are of merchantable quality, and sellers are entitled to payment according to the contract.",
        ],
        sw: [
          "Kampuni ni mtu wa kisheria anayejitegemea; wakurugenzi wana wajibu kwa kampuni na wanahisa wana haki ya taarifa, gawio na kutendewa kwa haki.",
          "Ushirikiano unatawaliwa na makubaliano ya ushirikiano, na washirika kwa kawaida wanawajibika kwa pamoja kwa madeni ya kampuni.",
          "Wanunuzi wana haki ya bidhaa zinazolingana na maelezo na zenye ubora wa kutosha, na wauzaji wana haki ya malipo kulingana na mkataba.",
        ],
      },
      steps: {
        en: [
          "Before signing, read the whole contract, confirm the other party's registration details, and agree on payment, delivery and dispute clauses in writing.",
          "Keep board resolutions, share records, invoices, delivery notes and correspondence.",
          "If a commercial dispute arises, check the dispute-resolution clause and send a written demand before filing.",
        ],
        sw: [
          "Kabla ya kusaini, soma mkataba wote, thibitisha taarifa za usajili za upande mwingine, na ukubaliane kwa maandishi kuhusu malipo, uwasilishaji na migogoro.",
          "Weka maazimio ya bodi, kumbukumbu za hisa, ankara, hati za uwasilishaji na mawasiliano.",
          "Mgogoro wa kibiashara ukizuka, angalia kifungu cha utatuzi na tuma madai kwa maandishi kabla ya kuwasilisha.",
        ],
      },
      help: {
        en: [
          "Business Registration Service (BRS) and Registrar of Companies — registration and filings.",
          "Commercial and Tax Division of the High Court — complex commercial disputes.",
          "Kenya National Chamber of Commerce and Industry — business support and arbitration referral.",
        ],
        sw: [
          "Huduma ya Usajili wa Biashara (BRS) na Msajili wa Kampuni — usajili na kuwasilisha nyaraka.",
          "Kitengo cha Biashara na Kodi cha Mahakama Kuu — migogoro tata ya kibiashara.",
          "Chama cha Kitaifa cha Biashara na Viwanda cha Kenya — msaada wa biashara na rufaa ya usuluhishi.",
        ],
      },
    },
  },
  {
    id: "contract-law",
    name: { en: "Contract Law & Agreements", sw: "Sheria ya Mikataba na Makubaliano" },
    description: {
      en: "Formation and enforcement of contracts, breach, remedies, sale of goods, standard terms and dispute resolution clauses.",
      sw: "Uundaji na utekelezaji wa mikataba, uvunjaji, masuluhisho, mauzo ya bidhaa, masharti ya kawaida na vifungu vya utatuzi.",
    },
    keywords: [
      "contract", "agreement", "breach", "offer", "acceptance", "consideration",
      "signature", "terms", "clause", "indemnity", "warranty", "force majeure",
      "novation", "mkataba", "makubaliano", "kuvunja mkataba", "vifungu", "sahihi",
      "ahadi", "malipo", "service agreement", "memorandum", "non disclosure", "nda",
      "confidentiality", "lease agreement", "supply contract", "terms and conditions",
      "fine print", "small print", "terminate contract", "kukomesha mkataba",
    ],
    sourceIds: [
      "law-of-contract-act", "sale-of-goods-act", "consumer-protection-act-2012",
      "arbitration-act-1995", "companies-act-2015",
    ],
    guide: {
      overview: {
        en: "A contract is a legally binding agreement supported by offer, acceptance, consideration and an intention to create legal relations. The Law of Contract Act, the Sale of Goods Act and the Consumer Protection Act supply default rules, and courts enforce valid contracts.",
        sw: "Mkataba ni makubaliano yenye nguvu ya kisheria yanayoungwa mkono na ofa, kukubali, kitu cha thamani na nia ya kuunda uhusiano wa kisheria. Sheria ya Mikataba, Sheria ya Mauzo ya Bidhaa na Sheria ya Ulinzi wa Mtumiaji zinaweka kanuni za msingi, na mahakama hutekeleza mikataba halali.",
      },
      rights: {
        en: [
          "You are bound by terms you sign, so read and understand every clause before signing — including termination, penalty and dispute clauses.",
          "A party harmed by a breach may claim damages, specific performance or other remedies set by the contract and the law.",
          "An unfair term in a standard consumer contract may be challenged under the Consumer Protection Act.",
        ],
        sw: [
          "Unafungwa na masharti unayosaini, hivyo soma na uelewe kila kifungu kabla ya kusaini — ikiwemo kukomesha, adhabu na migogoro.",
          "Upande ulioathirika na uvunjaji unaweza kudai fidia, utekelezaji mahususi au masuluhisho mengine yaliyowekwa na mkataba na sheria.",
          "Kifungu kisicho cha haki katika mkataba wa kawaida wa mtumiaji kinaweza kupingwa chini ya Sheria ya Ulinzi wa Mtumiaji.",
        ],
      },
      steps: {
        en: [
          "Put the agreement in writing, identify the parties clearly, and record price, timeline, deliverables and how disputes will be resolved.",
          "Keep signed copies and all correspondence, invoices and proof of payment.",
          "If the other side breaches the contract, notify them in writing and request a cure within a deadline before considering negotiation, mediation, arbitration or court.",
        ],
        sw: [
          "Weka makubaliano kwa maandishi, tambua wahusika wazi, na andika bei, muda, vitu vya kukabidhi na jinsi migogoro itakavyotatuliwa.",
          "Weka nakala zilizosainiwa na mawasiliano yote, ankara na uthibitisho wa malipo.",
          "Upande mwingine ukivunja mkataba, mjulishe kwa maandishi na omba urekebishaji ndani ya muda kabla ya kufikiria majadiliano, upatanisho, usuluhishi au mahakama.",
        ],
      },
      help: {
        en: [
          "National Legal Aid Service (LAS) — legal support for eligible parties.",
          "Chartered Institute of Arbitrators (Kenya Branch) — arbitration and mediation.",
          "Commercial and Tax Division of the High Court — contractual disputes.",
        ],
        sw: [
          "Huduma ya Kitaifa ya Msaada wa Kisheria (LAS) — msaada wa kisheria kwa wahusika wanaostahili.",
          "Chartered Institute of Arbitrators (Tawi la Kenya) — usuluhishi na upatanisho.",
          "Kitengo cha Biashara na Kodi cha Mahakama Kuu — migogoro ya mikataba.",
        ],
      },
    },
  },
  {
    id: "consumer-protection",
    name: { en: "Consumer Protection & Refunds", sw: "Ulinzi wa Mtumiaji na Marejesho" },
    description: {
      en: "Rights of buyers of goods and services: defective products, refunds, warranties, misleading adverts, unfair terms and complaint routes.",
      sw: "Haki za wanunuzi wa bidhaa na huduma: bidhaa zenye kasoro, marejesho, dhamana, matangazo ya udanganyifu, masharti yasiyo ya haki na njia za malalamiko.",
    },
    keywords: [
      "consumer", "buyer", "purchaser", "seller", "goods", "services", "refund",
      "faulty", "defective", "warranty", "guarantee", "misleading", "advertisement",
      "fake", "counterfeit", "receipt", "mtumiaji", "mnunuzi", "muuzaji", "bidhaa",
      "huduma", "marejesho", "malalamiko", "kasoro", "dhamana", "risiti", "bei",
      "udukuzi", "bidhaa bandia", "consumer complaint", "unfair terms", "online purchase",
      "delivery", "refund policy", "warranty claim", "expired product", "shortchanged",
    ],
    sourceIds: [
      "consumer-protection-act-2012", "sale-of-goods-act", "law-of-contract-act",
    ],
    guide: {
      overview: {
        en: "The Consumer Protection Act, 2012 protects buyers of goods and services from unfair practices, defective products and misleading advertisements. The Sale of Goods Act implies conditions that goods match their description and are of merchantable quality.",
        sw: "Sheria ya Ulinzi wa Mtumiaji ya 2012 inalinda wanunuzi wa bidhaa na huduma dhidi ya vitendo visivyo vya haki, bidhaa zenye kasoro na matangazo ya udanganyifu. Sheria ya Mauzo ya Bidhaa inaweka masharti kwamba bidhaa zilingane na maelezo na ziwe na ubora wa kutosha.",
      },
      rights: {
        en: [
          "You are entitled to goods that are fit for purpose, match their description and are of satisfactory quality.",
          "You may claim a repair, replacement or refund for defective goods, and compensation for loss caused by unfair business conduct.",
          "Businesses must not use false or misleading advertisements, unfair contract terms or high-pressure sales tactics.",
        ],
        sw: [
          "Una haki ya bidhaa zinazofaa kwa matumizi yaliyokusudiwa, zinazolingana na maelezo na zenye ubora wa kuridhisha.",
          "Unaweza kudai urekebishaji, kubadilishwa au marejesho kwa bidhaa zenye kasoro, na fidia kwa hasara iliyosababishwa na biashara isiyo ya haki.",
          "Biashara hazipaswi kutumia matangazo ya uongo au ya kupotosha, masharti yasiyo ya haki ya mkataba au mbinu za shinikizo la mauzo.",
        ],
      },
      steps: {
        en: [
          "Keep the receipt, warranty card, packaging, advert or online order and any messages with the seller.",
          "Write a complaint letter stating the problem, the remedy you want (refund, replacement or repair) and a deadline.",
          "If the seller refuses, escalate to the Competition Authority of Kenya, a consumer organisation or the Small Claims Court for claims up to KES 1,000,000.",
        ],
        sw: [
          "Weka risiti, kadi ya dhamana, kifungashio, tangazo au oda ya mtandaoni na ujumbe wowote na muuzaji.",
          "Andika barua ya malalamiko ukieleza tatizo, suluhisho unalotaka (marejesho, kubadilishwa au kurekebishwa) na muda wa mwisho.",
          "Muuzaji akikataa, peleka suala kwa Mamlaka ya Ushindani wa Kenya, shirika la watumiaji au Mahakama ya Madai Madogo kwa madai hadi KES 1,000,000.",
        ],
      },
      help: {
        en: [
          "Competition Authority of Kenya — consumer complaints and unfair market conduct.",
          "Kenya Bureau of Standards (KEBS) — product quality and standards complaints.",
          "Small Claims Court — refund and defective goods claims up to KES 1,000,000.",
        ],
        sw: [
          "Mamlaka ya Ushindani wa Kenya — malalamiko ya watumiaji na mwenendo usio wa haki wa soko.",
          "Shirika la Viwango la Kenya (KEBS) — malalamiko ya ubora na viwango vya bidhaa.",
          "Mahakama ya Madai Madogo — madai ya marejesho na bidhaa zenye kasoro hadi KES 1,000,000.",
        ],
      },
    },
  },
  {
    id: "tax-law",
    name: { en: "Tax Law & KRA Disputes", sw: "Sheria ya Kodi na Migogoro ya KRA" },
    description: {
      en: "Income tax, VAT, PAYE, tax returns, assessments, penalties, objections and appeals at the Tax Tribunal.",
      sw: "Kodi ya mapato, VAT, PAYE, marejesho ya kodi, tathmini, adhabu, pingamizi na rufaa katika Baraza la Kodi.",
    },
    keywords: [
      "tax", "taxes", "kra", "kodi", "ushuru", "income tax", "vat", "paye",
      "withholding", "tax return", "assessment", "default assessment", "penalty",
      "objection", "tax appeal", "tin", "kodi ya mapato", "kodi ya ongezeko la thamani",
      "mapato", "mrabaha", "turnover tax", "rental income", "excise", "customs",
      "tax compliance", "msamaha wa kodi", "taxpayer", "mlipa kodi", "tax dispute",
      "tax tribunal", "itax", "paye refund", "kodi ya pango", "tax audit",
    ],
    sourceIds: ["income-tax-act", "value-added-tax-act", "tax-procedures-act", "public-finance-management-act-2012"],
    guide: {
      overview: {
        en: "The Income Tax Act charges tax on income, the Value Added Tax Act charges VAT on taxable supplies and imports, and the Tax Procedures Act sets rules for returns, assessments, penalties, objections and appeals. Tax disputes go to the Tax Appeals Tribunal before the High Court.",
        sw: "Sheria ya Kodi ya Mapato inatoza kodi kwa mapato, Sheria ya Kodi ya Ongezeko la Thamani inatoza VAT kwa bidhaa na huduma na uagizaji, na Sheria ya Taratibu za Kodi inaweka kanuni za marejesho, tathmini, adhabu, pingamizi na rufaa. Migogoro ya kodi huenda Baraza la Rufaa za Kodi kabla ya Mahakama Kuu.",
      },
      rights: {
        en: [
          "A taxpayer must be given notice of an assessment and a fair opportunity to object within the statutory period.",
          "The Kenya Revenue Authority must follow the Tax Procedures Act when demanding tax, penalties or interest and when conducting audits.",
          "A taxpayer who disagrees with an objection decision may appeal to the Tax Appeals Tribunal within the prescribed time.",
        ],
        sw: [
          "Mlipa kodi lazima apewe taarifa ya tathmini na nafasi ya haki ya kupinga ndani ya muda uliowekwa na sheria.",
          "Mamlaka ya Mapato ya Kenya lazima ifuate Sheria ya Taratibu za Kodi inapodai kodi, adhabu au riba na inapofanya ukaguzi.",
          "Mlipa kodi asiyekubaliana na uamuzi wa pingamizi anaweza kukata rufaa Baraza la Rufaa za Kodi ndani ya muda uliowekwa.",
        ],
      },
      steps: {
        en: [
          "Check your iTax account, TIN details and all returns or assessments; download and keep the notices you receive.",
          "If you disagree with an assessment, file a notice of objection on iTax within the deadline stated in the notice (usually 30 days).",
          "Keep invoices, receipts, bank statements and business records, and consult a tax agent or advocate before the objection deadline passes.",
        ],
        sw: [
          "Angalia akaunti yako ya iTax, taarifa za TIN na marejesho au tathmini zote; pakua na uweke taarifa unazopokea.",
          "Ikiwa hukubaliani na tathmini, wasilisha taarifa ya pingamizi kwenye iTax ndani ya muda ulioelezwa (kwa kawaida siku 30).",
          "Weka ankara, risiti, taarifa za benki na kumbukumbu za biashara, na shauriana na wakala wa kodi au wakili kabla ya muda wa pingamizi kuisha.",
        ],
      },
      help: {
        en: [
          "Kenya Revenue Authority (KRA) — iTax services and taxpayer education.",
          "Tax Appeals Tribunal — appeals against KRA objection decisions.",
          "Office of the Tax Ombudsman — complaints about KRA service or conduct.",
        ],
        sw: [
          "Mamlaka ya Mapato ya Kenya (KRA) — huduma za iTax na elimu kwa mlipa kodi.",
          "Baraza la Rufaa za Kodi — rufaa dhidi ya maamuzi ya pingamizi ya KRA.",
          "Ofisi ya Mwakilishi wa Mlipa Kodi — malalamiko kuhusu huduma au mwenendo wa KRA.",
        ],
      },
    },
  },
  {
    id: "banking-finance",
    name: { en: "Banking, Credit & Digital Lenders", sw: "Benki, Mikopo na Wakopeshaji wa Kidijitali" },
    description: {
      en: "Bank accounts, loans, interest and charges, mobile lending, debt collection, Central Bank regulation and customer complaints.",
      sw: "Akaunti za benki, mikopo, riba na gharama, ukopeshaji wa simu, ukusanyaji wa madeni, udhibiti wa Benki Kuu na malalamiko ya wateja.",
    },
    keywords: [
      "bank", "banking", "loan", "credit", "interest", "account", "overdraft", "cbk",
      "central bank", "mobile money", "fintech", "benki", "mkopo", "riba", "akaunti",
      "malipo", "transaction", "charges", "agency banking", "digital lender", "loan app",
      "debt collector", "deni", "wakopeshaji", "fedha", "hisa", "bond", "savings",
      "credit reference", "crb", "listing", "guarantor", "mobile loan", "fuliza",
    ],
    sourceIds: ["banking-act", "central-bank-of-kenya-act", "law-of-contract-act", "limitation-of-actions-act"],
    guide: {
      overview: {
        en: "The Banking Act licenses and supervises commercial banks, while the Central Bank of Kenya Act gives the Central Bank power to regulate the financial sector and protect the currency. Consumer disputes over accounts, loans and digital lenders go first to the institution and then to the relevant regulator.",
        sw: "Sheria ya Benki inatoa leseni na kusimamia benki za biashara, wakati Sheria ya Benki Kuu ya Kenya inampa Benki Kuu mamlaka ya kudhibiti sekta ya fedha na kulinda sarafu. Migogoro ya wateja kuhusu akaunti, mikopo na wakopeshaji wa kidijitali huenda kwanza kwa taasisi na kisha kwa mdhibiti husika.",
      },
      rights: {
        en: [
          "A bank must disclose interest rates, fees and charges clearly and must not apply unlawful or undisclosed charges to your account.",
          "Customers have the right to complain about unauthorised transactions, debt-collection harassment or misleading loan terms.",
          "A guarantor or borrower facing default should receive proper notices before recovery action or credit reference listing.",
        ],
        sw: [
          "Benki lazima ifichue viwango vya riba, ada na gharama wazi na haipaswi kutoza gharama zisizo halali au zisizojulikana kwenye akaunti yako.",
          "Wateja wana haki ya kulalamika kuhusu miamala isiyoidhinishwa, unyanyasaji wa wakusanyaji wa madeni au masharti ya mkopo ya kupotosha.",
          "Mdhamini au mkopaji anayekabiliwa na kushindwa kulipa anapaswa kupata taarifa sahihi kabla ya hatua za urejeshaji au kuorodheshwa kwenye kumbukumbu za mikopo.",
        ],
      },
      steps: {
        en: [
          "Keep bank statements, loan agreements, M-Pesa messages and any demand letters or call logs.",
          "Write a formal complaint to the bank or lender and keep the ticket or reference number.",
          "If unresolved, complain to the Central Bank of Kenya or the relevant regulator; consult an advocate for recovery suits.",
        ],
        sw: [
          "Weka taarifa za benki, mikataba ya mikopo, ujumbe wa M-Pesa na barua zozote za madai au kumbukumbu za simu.",
          "Andika malalamiko rasmi kwa benki au mkopeshaji na weka namba ya tiketi au kumbukumbu.",
          "Bila kutatuliwa, lalamika Benki Kuu ya Kenya au mdhibiti husika; shauriana na wakili kwa kesi za urejeshaji.",
        ],
      },
      help: {
        en: [
          "Central Bank of Kenya — bank supervision, currency and consumer protection.",
          "Banking Fraud Investigation Unit (BFIU) — fraud and unauthorised transactions.",
          "Small Claims Court and Commercial Court — loan and recovery disputes.",
        ],
        sw: [
          "Benki Kuu ya Kenya — usimamizi wa benki, sarafu na ulinzi wa wateja.",
          "Kitengo cha Uchunguzi wa Ulaghai wa Benki (BFIU) — ulaghai na miamala isiyoidhinishwa.",
          "Mahakama ya Madai Madogo na Mahakama ya Biashara — migogoro ya mikopo na urejeshaji.",
        ],
      },
    },
  },
  {
    id: "insurance",
    name: { en: "Insurance & Motor Third-Party Claims", sw: "Bima na Madai ya Bima ya Wengine" },
    description: {
      en: "Insurance policies, claims, premium disputes, third-party motor insurance, accident compensation and complaints to the regulator.",
      sw: "Sera za bima, madai, migogoro ya malipo, bima ya gari kwa watu wengine, fidia ya ajali na malalamiko kwa mdhibiti.",
    },
    keywords: [
      "insurance", "insurer", "policy", "premium", "claim", "cover", "bima",
      "kampuni ya bima", "madai ya bima", "third party", "motor", "accident",
      "ajali", "gari", "compensation", "fidia", "underwriter", "broker", "agent",
      "life insurance", "comprehensive", "excess", "exclusion", "claim rejected",
      "bima ya afya", "bima ya gari", "masharti ya bima", "third party insurance",
    ],
    sourceIds: ["insurance-act", "insurance-motor-third-party-act", "consumer-protection-act-2012"],
    guide: {
      overview: {
        en: "The Insurance Act, 1985 (Cap. 487) regulates insurers, brokers and agents and sets rules on policies and claims. The Insurance (Motor Vehicles Third Party Risks) Act (Cap. 405) makes third-party motor insurance compulsory for vehicles used on roads.",
        sw: "Sheria ya Bima ya 1985 (Cap. 487) inadhibiti watoa bima, madalali na mawakala na kuweka kanuni za sera na madai. Sheria ya Bima ya Magari (Hatari za Watu Wengine) (Cap. 405) inafanya bima ya gari kwa watu wengine kuwa ya lazima kwa magari yanayotumika barabarani.",
      },
      rights: {
        en: [
          "An insurer must deal with claims fairly and promptly and give reasons when it rejects or reduces a claim.",
          "Every motor vehicle on the road should have at least third-party insurance; accident victims can claim against the insurer of the responsible vehicle.",
          "A policyholder may complain to the Insurance Regulatory Authority (IRA) about unfair treatment.",
        ],
        sw: [
          "Mtoa bima lazima ashughulikie madai kwa haki na haraka na atoe sababu anapokataa au kupunguza dai.",
          "Kila gari barabarani linapaswa kuwa na angalau bima ya watu wengine; waathiriwa wa ajali wanaweza kudai dhidi ya bima ya gari lililosababisha ajali.",
          "Mmiliki wa sera anaweza kulalamika kwa Mamlaka ya Udhibiti wa Bima (IRA) kuhusu kutendewa isivyo haki.",
        ],
      },
      steps: {
        en: [
          "Read your policy schedule and note the cover, exclusions, excess and claim-notification deadlines.",
          "Report any accident or loss immediately to your insurer and to the police, and keep the police abstract and receipts.",
          "If a claim is delayed or rejected, put your complaint in writing to the insurer, then escalate to IRA with copies of the policy and correspondence.",
        ],
        sw: [
          "Soma ratiba ya sera yako na uangalie bima, vitu visivyojumuishwa, kiasi cha kujilipia na muda wa kutoa taarifa ya dai.",
          "Ripoti ajali au hasara mara moja kwa mtoa bima wako na polisi, na weka muhtasari wa polisi na risiti.",
          "Dai likichelewa au kukataliwa, andika malalamiko kwa mtoa bima, kisha peleka IRA pamoja na nakala za sera na mawasiliano.",
        ],
      },
      help: {
        en: [
          "Insurance Regulatory Authority (IRA) — licensing, supervision and consumer complaints.",
          "Kenya Police — police abstract for accident and theft claims.",
          "Small Claims Court — disputed insurance amounts up to KES 1,000,000.",
        ],
        sw: [
          "Mamlaka ya Udhibiti wa Bima (IRA) — leseni, usimamizi na malalamiko ya wateja.",
          "Polisi wa Kenya — muhtasari wa polisi kwa madai ya ajali na wizi.",
          "Mahakama ya Madai Madogo — madai ya bima yenye mgogoro hadi KES 1,000,000.",
        ],
      },
    },
  },
  {
    id: "intellectual-property",
    name: { en: "Intellectual Property: Copyright, Trademarks & Patents", sw: "Haki Miliki: Hakimiliki, Chapa za Biashara na Hataza" },
    description: {
      en: "Copyright in creative works, trademark registration and infringement, patents, utility models, industrial designs and enforcement.",
      sw: "Hakimiliki katika kazi za ubunifu, usajili na ukiukaji wa chapa za biashara, hataza, miundo ya matumizi, miundo ya viwanda na utekelezaji.",
    },
    keywords: [
      "copyright", "trademark", "trade mark", "patent", "intellectual property",
      "infringement", "piracy", "brand", "logo", "song", "music", "book", "invention",
      "hakimiliki", "chapa ya biashara", "uvumbuzi", "ubunifu", "nakala", "kunakili",
      "plagiarism", "design", "utility model", "kipi", "creative", "royalty", "licence",
      "counterfeit", "passing off", "trade secret", "muziki", "filamu", "picha",
    ],
    sourceIds: ["copyright-act", "trade-marks-act", "industrial-property-act", "consumer-protection-act-2012"],
    guide: {
      overview: {
        en: "The Copyright Act, 2001 protects original literary, musical, artistic, audio-visual and software works. The Trade Marks Act (Cap. 506) protects registered brands and logos, and the Industrial Property Act, 2001 protects patents, utility models and industrial designs through KIPI.",
        sw: "Sheria ya Hakimiliki ya 2001 inalinda kazi asili za fasihi, muziki, sanaa, sauti na picha na programu za kompyuta. Sheria ya Chapa za Biashara (Cap. 506) inalinda chapa na nembo zilizosajiliwa, na Sheria ya Haki Miliki ya Viwanda ya 2001 inalinda hataza, miundo ya matumizi na miundo ya viwanda kupitia KIPI.",
      },
      rights: {
        en: [
          "Copyright arises automatically when an original work is created and fixed; registration with the Kenya Copyright Board is evidence of ownership.",
          "A trademark owner has exclusive rights to use and license the mark and can sue for infringement and passing off.",
          "A patent or utility model gives the owner the right to exclude others from exploiting the invention for the statutory period.",
        ],
        sw: [
          "Hakimiliki hutokea moja kwa moja kazi asili inapoundwa na kurekodiwa; usajili na Baraza la Hakimiliki la Kenya ni ushahidi wa umiliki.",
          "Mmiliki wa chapa ana haki ya kipekee ya kutumia na kutoa leseni ya chapa na anaweza kushtaki kwa ukiukaji na kupitisha jina.",
          "Hataza au muundo wa matumizi humpa mmiliki haki ya kuzuia wengine kutumia uvumbuzi kwa muda uliowekwa na sheria.",
        ],
      },
      steps: {
        en: [
          "Keep dated evidence of creation: drafts, recordings, source files, design files and contracts with collaborators.",
          "Register trademarks, designs and patents with KIPI, and record copyright works with the Kenya Copyright Board where appropriate.",
          "Send a cease-and-desist letter and gather proof of infringement; consult an IP advocate about urgent injunctions.",
        ],
        sw: [
          "Weka ushahidi wa tarehe ya uundaji: rasimu, rekodi, faili za chanzo, faili za michoro na mikataba na washiriki.",
          "Sajili chapa za biashara, miundo na hataza na KIPI, na sajili kazi za hakimiliki na Baraza la Hakimiliki la Kenya inapofaa.",
          "Tuma barua ya kusitisha na kukusanya ushahidi wa ukiukaji; shauriana na wakili wa haki miliki kuhusu amri za haraka.",
        ],
      },
      help: {
        en: [
          "Kenya Copyright Board (KECOBO) — copyright registration and enforcement.",
          "Kenya Industrial Property Institute (KIPI) — trademarks, patents and industrial designs.",
          "Anti-Counterfeit Authority — complaints about counterfeit goods.",
        ],
        sw: [
          "Baraza la Hakimiliki la Kenya (KECOBO) — usajili na utekelezaji wa hakimiliki.",
          "Taasisi ya Haki Miliki ya Viwanda ya Kenya (KIPI) — chapa za biashara, hataza na miundo ya viwanda.",
          "Mamlaka ya Kupambana na Bidhaa Bandia — malalamiko kuhusu bidhaa bandia.",
        ],
      },
    },
  },
  {
    id: "cyber-data",
    name: { en: "Data Protection, Privacy & Cybercrime", sw: "Ulinzi wa Data, Faragha na Uhalifu wa Mtandao" },
    description: {
      en: "Personal data rights, consent, data breaches, privacy, online fraud, hacking, cyberstalking and social media complaints.",
      sw: "Haki za data binafsi, idhini, uvujaji wa data, faragha, ulaghai wa mtandao, udukuzi, unyanyasaji wa mtandao na malalamiko ya mitandao ya kijamii.",
    },
    keywords: [
      "data", "privacy", "personal data", "cyber", "cybercrime", "hacking", "hacked",
      "online", "internet", "social media", "whatsapp", "facebook", "instagram",
      "tiktok", "fraud", "scam", "phishing", "sim swap", "identity theft", "faragha",
      "data binafsi", "mtandao", "uhalifu wa mtandao", "utapeli", "udanganyifu",
      "uvujaji", "odpc", "data commissioner", "consent", "idhini", "account hacked",
      "cyberbullying", "stalking", "sextortion", "leaked photos", "picha za siri",
      "malware", "ransomware", "otp", "m-pesa fraud", "password", "data breach",
    ],
    sourceIds: ["data-protection-act-2019", "computer-misuse-cybercrimes-act-2018", "constitution-ke-2010"],
    guide: {
      overview: {
        en: "The Data Protection Act, 2019 gives individuals control over their personal data and is enforced by the Office of the Data Protection Commissioner (ODPC). The Computer Misuse and Cybercrimes Act, 2018 criminalises hacking, online fraud, cyberstalking and other computer-related offences.",
        sw: "Sheria ya Ulinzi wa Data ya 2019 inampa mtu udhibiti juu ya data yake binafsi na inatekelezwa na Ofisi ya Kamishna wa Ulinzi wa Data (ODPC). Sheria ya Matumizi Mabaya ya Kompyuta na Uhalifu wa Mtandao ya 2018 inafanya udukuzi, ulaghai wa mtandao, unyanyasaji wa mtandao na makosa mengine ya kompyuta kuwa jinai.",
      },
      rights: {
        en: [
          "You have the right to be informed when your personal data is collected, to access it, to correct it and to request deletion where the law allows.",
          "Organisations must obtain consent, use data only for the stated purpose, and notify the ODPC and affected persons of a data breach.",
          "Hacking, online impersonation, publishing intimate images without consent and cyberstalking are criminal offences reportable to the police.",
        ],
        sw: [
          "Una haki kujulishwa wakati data yako binafsi inakusanywa, kuipata, kuirekebisha na kuomba ifutwe pale sheria inaruhusu.",
          "Mashirika lazima yapate idhini, yatumie data kwa madhumuni yaliyotajwa tu, na yajulishe ODPC na watu walioathirika kuhusu uvujaji wa data.",
          "Udukuzi, kujifanya mtu mwingine mtandaoni, kuchapisha picha za siri bila idhini na unyanyasaji wa mtandao ni makosa ya jinai yanayoripotiwa polisi.",
        ],
      },
      steps: {
        en: [
          "Screenshot and save the offending posts, messages, links and account details before they are deleted.",
          "Report online fraud or hacking to the police (DCI Cybercrime Unit) and your bank or mobile money provider immediately.",
          "Complain to the ODPC about misuse of personal data and to the relevant platform; change passwords and enable two-factor authentication.",
        ],
        sw: [
          "Piga picha ya skrini na uweke machapisho, ujumbe, viungo na taarifa za akaunti kabla ya kufutwa.",
          "Ripoti ulaghai au udukuzi wa mtandao kwa polisi (Kitengo cha Uhalifu wa Mtandao cha DCI) na benki yako au mtoa huduma wa pesa za simu mara moja.",
          "Lalamika ODPC kuhusu matumizi mabaya ya data binafsi na kwa jukwaa husika; badilisha nenosiri na washa uthibitishaji wa hatua mbili.",
        ],
      },
      help: {
        en: [
          "Office of the Data Protection Commissioner (ODPC) — data protection complaints.",
          "DCI Cybercrime Unit / Kenya Police — online fraud, hacking and cyberstalking reports.",
          "Communication Authority of Kenya — SIM registration and telecom complaints.",
        ],
        sw: [
          "Ofisi ya Kamishna wa Ulinzi wa Data (ODPC) — malalamiko ya ulinzi wa data.",
          "Kitengo cha Uhalifu wa Mtandao cha DCI / Polisi wa Kenya — ripoti za ulaghai, udukuzi na unyanyasaji wa mtandao.",
          "Mamlaka ya Mawasiliano ya Kenya — usajili wa SIM na malalamiko ya mawasiliano.",
        ],
      },
    },
  },
  {
    id: "traffic-road-safety",
    name: { en: "Traffic, Motor Vehicles & Road Safety", sw: "Trafiki, Magari na Usalama Barabarani" },
    description: {
      en: "Driving licences, traffic offences, police stops, accident liability, motor insurance, PSV rules and road safety.",
      sw: "Leseni za udereva, makosa ya trafiki, kizuizi cha polisi, dhima ya ajali, bima ya gari, kanuni za magari ya umma na usalama barabarani.",
    },
    keywords: [
      "traffic", "road", "vehicle", "car", "matatu", "boda boda", "motorcycle", "driver",
      "driving licence", "driving license", "accident", "speeding", "police roadblock",
      "psv", "gari", "usafiri", "barabara", "dereva", "leseni ya udereva", "ajali",
      "polisi barabarani", "kasi", "usafiri wa umma", "trafiki", "drunk driving",
      "pillion", "helmet", "speed limit", "traffic offence", "faini ya trafiki",
      "motor vehicle", "inspection", "logbook", "number plate",
    ],
    sourceIds: ["traffic-act", "insurance-motor-third-party-act", "insurance-act", "constitution-ke-2010"],
    guide: {
      overview: {
        en: "The Traffic Act (Cap. 403) regulates motor vehicles, driving licences, traffic offences, speed limits and accident duties. The Insurance (Motor Vehicles Third Party Risks) Act requires third-party cover, and the National Transport and Safety Authority administers licensing and road safety.",
        sw: "Sheria ya Trafiki (Cap. 403) inadhibiti magari, leseni za udereva, makosa ya trafiki, kikomo cha kasi na wajibu wa ajali. Sheria ya Bima ya Magari (Hatari za Watu Wengine) inahitaji bima ya watu wengine, na Mamlaka ya Kitaifa ya Usafiri na Usalama Barabarani inasimamia leseni na usalama barabarani.",
      },
      rights: {
        en: [
          "A police officer may only stop or search a vehicle lawfully, and an alleged traffic offender should be informed of the offence and the option to pay a fine or attend court.",
          "Every vehicle on the road must have valid third-party insurance; accident victims can claim compensation from the insurer of the vehicle at fault.",
          "After an accident, every driver must stop, give reasonable assistance and report to the nearest police station within 24 hours.",
        ],
        sw: [
          "Polisi anaweza kusimamisha au kukagua gari kwa mujibu wa sheria tu, na anayedaiwa kosa la trafiki anapaswa kujulishwa kosa na chaguo la kulipa faini au kuhudhuria mahakama.",
          "Kila gari barabarani lazima liwe na bima halali ya watu wengine; waathiriwa wa ajali wanaweza kudai fidia kutoka kwa bima ya gari lenye kosa.",
          "Baada ya ajali, kila dereva lazima asimame, atoe msaada unaofaa na kuripoti kituo cha polisi kilicho karibu ndani ya saa 24.",
        ],
      },
      steps: {
        en: [
          "After any accident: stop, check for injuries, call emergency services (999 or 112), record vehicle numbers and take photos.",
          "Report to the police and obtain a police abstract; notify your insurer immediately and keep all receipts and medical records.",
          "For traffic fines or licence issues, verify the offence through the official system and seek advice before admitting or paying anything disputed.",
        ],
        sw: [
          "Baada ya ajali: simama, angalia majeraha, piga huduma za dharura (999 au 112), andika namba za magari na piga picha.",
          "Ripoti polisi na upate muhtasari wa polisi; mjulishe mtoa bima wako mara moja na weka risiti zote na kumbukumbu za matibabu.",
          "Kwa faini za trafiki au masuala ya leseni, thibitisha kosa kupitia mfumo rasmi na tafuta ushauri kabla ya kukiri au kulipa kitu kinachopingwa.",
        ],
      },
      help: {
        en: [
          "National Transport and Safety Authority (NTSA) — licences, vehicle inspection and road safety.",
          "Kenya Police Traffic Department — accident reports and traffic offences.",
          "Insurance Regulatory Authority (IRA) — motor insurance complaints.",
        ],
        sw: [
          "Mamlaka ya Kitaifa ya Usafiri na Usalama Barabarani (NTSA) — leseni, ukaguzi wa magari na usalama barabarani.",
          "Idara ya Trafiki ya Polisi wa Kenya — ripoti za ajali na makosa ya trafiki.",
          "Mamlaka ya Udhibiti wa Bima (IRA) — malalamiko ya bima ya magari.",
        ],
      },
    },
  },
]
