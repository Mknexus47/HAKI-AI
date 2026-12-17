import type { LegalTopic } from "./taxonomy-types"

export const CORE_TOPICS: LegalTopic[] = [
  {
    id: "constitutional-law",
    name: { en: "Constitutional Law & Bill of Rights", sw: "Sheria ya Katiba na Haki za Msingi" },
    description: {
      en: "The Constitution of Kenya 2010: sovereignty, devolution, fundamental rights and constitutional remedies.",
      sw: "Katiba ya Kenya 2010: mamlaka ya wananchi, ugatuzi, haki za msingi na masuluhisho ya kikatiba.",
    },
    keywords: [
      "constitution", "constitutional", "katiba", "bill of rights", "haki za msingi",
      "fundamental rights", "sovereignty", "devolution", "ugatuzi", "chapter four",
      "sura ya nne", "constitutional petition", "ombi la kikatiba", "supremacy",
      "utawala wa katiba", "public participation", "ushiriki wa umma", "equality",
      "usawa", "freedom of expression", "uhuru wa kujieleza",
    ],
    sourceIds: ["constitution-ke-2010", "access-to-information-act-2016"],
    guide: {
      overview: {
        en: "The Constitution of Kenya, 2010 is the supreme law; any law or conduct that contradicts it is invalid. Chapter Four contains the Bill of Rights protecting civil, political, economic, social and cultural rights for everyone in Kenya.",
        sw: "Katiba ya Kenya, 2010 ni sheria kuu; sheria au kitendo chochote kinachopingana nayo ni batili. Sura ya Nne ina Haki za Msingi zinazolinda haki za kiraia, kisiasa, kiuchumi, kijamii na kiutamaduni kwa kila mtu nchini Kenya.",
      },
      rights: {
        en: [
          "Rights may be limited only by law and only to the extent that is reasonable and justifiable in an open democratic society.",
          "Everyone is equal before the law and has equal protection and benefit of the law.",
          "A violated right can be enforced by applying to the High Court or the appropriate court or tribunal.",
        ],
        sw: [
          "Haki zinaweza kupunguzwa tu kwa sheria na kwa kiwango kinachofaa na kuhalalishwa katika jamii huru ya kidemokrasia.",
          "Kila mtu ni sawa mbele ya sheria na ana haki ya ulinzi na manufaa sawa ya sheria.",
          "Haki iliyovunjwa inaweza kutekelezwa kwa kuwasilisha ombi Mahakama Kuu au mahakama au baraza linalofaa.",
        ],
      },
      steps: {
        en: [
          "Identify the specific right affected and the facts showing how it was limited.",
          "Gather evidence (letters, messages, photos, witness details) and keep a dated timeline.",
          "Seek advice from an advocate or legal aid provider on whether to petition the High Court or use another forum.",
        ],
        sw: [
          "Tambua haki mahususi iliyoathiriwa na ukweli unaoonyesha jinsi ilivyopunguzwa.",
          "Kusanya ushahidi (barua, ujumbe, picha, taarifa za mashahidi) na weka mfuatano wa tarehe.",
          "Tafuta ushauri kwa wakili au mtoa msaada wa kisheria kuhusu kuwasilisha ombi Mahakama Kuu au kutumia njia nyingine.",
        ],
      },
      help: {
        en: [
          "Kenya National Commission on Human Rights (KNCHR) — complaints about rights violations.",
          "National Legal Aid Service (LAS) — free legal representation for eligible persons.",
          "Kenya Law — official copies of the Constitution and statutes.",
        ],
        sw: [
          "Tume ya Kitaifa ya Haki za Binadamu (KNCHR) — malalamiko kuhusu ukiukaji wa haki.",
          "Huduma ya Kitaifa ya Msaada wa Kisheria (LAS) — uwakilishi wa bure kwa wanaostahili.",
          "Kenya Law — nakala rasmi za Katiba na sheria.",
        ],
      },
    },
  },
  {
    id: "criminal-law",
    name: { en: "Criminal Law & Procedure", sw: "Sheria ya Jinai na Utaratibu" },
    description: {
      en: "Arrest, police powers, bail, charges, trial procedure, evidence, defences and sexual offences.",
      sw: "Kukamatwa, mamlaka ya polisi, dhamana, mashtaka, mchakato wa kesi, ushahidi, utetezi na makosa ya kijinsia.",
    },
    keywords: [
      "arrest", "arrested", "police", "bail", "bond", "charge", "charged", "criminal",
      "crime", "offence", "offense", "prosecution", "accused", "suspect", "remand",
      "custody", "prison", "plea", "trial", "sentence", "conviction", "appeal",
      "evidence", "witness", "search warrant", "kukamatwa", "kumkamata", "polisi",
      "dhamana", "mashtaka", "mshitakiwa", "jinai", "uhalifu", "kosa", "gereza",
      "rumande", "ushahidi", "shahidi", "hukumu", "rufaa", "theft", "wizi", "murder",
      "assault", "robbery", "fraud", "utapeli", "defilement", "rape", "bribery",
      "corruption", "counterfeit", "police statement", "taarifa ya polisi",
    ],
    sourceIds: [
      "penal-code", "criminal-procedure-code", "evidence-act",
      "sexual-offences-act-2006", "counter-trafficking-act-2010",
      "victim-protection-act-2014", "constitution-ke-2010",
    ],
    guide: {
      overview: {
        en: "The Penal Code defines offences and penalties, while the Criminal Procedure Code governs arrest, charging, bail, trial and appeal. Special statutes cover sexual offences, trafficking and victim protection, and an accused person is presumed innocent until proven guilty.",
        sw: "Kanuni ya Adhabu inaeleza makosa na adhabu, wakati Sheria ya Utaratibu wa Jinai inatawala kukamatwa, kushtakiwa, dhamana, kesi na rufaa. Sheria maalum zinashughulikia makosa ya kijinsia, usafirishaji haramu na ulinzi wa waathiriwa, na mtuhumiwa anadhaniwa hana hatia hadi ithibitishwe.",
      },
      rights: {
        en: [
          "An arrested person must be told the reason for arrest, allowed to communicate with an advocate and family, and brought before a court promptly (generally within 24 hours).",
          "You have the right to remain silent, not to be forced to confess, and to be released on bond or bail unless there are compelling reasons against it.",
          "Every accused person has the right to a fair hearing, legal representation, and to appeal a conviction or sentence.",
        ],
        sw: [
          "Mtu aliyekamatwa lazima aambiwe sababu ya kukamatwa, aruhusiwe kuwasiliana na wakili na familia, na kupelekwa mahakamani haraka (kwa kawaida ndani ya saa 24).",
          "Una haki ya kunyamaza, kutolazimishwa kukiri, na kuachiliwa kwa dhamana isipokuwa kuna sababu thabiti za kuzuia.",
          "Kila mtuhumiwa ana haki ya kusikilizwa kwa haki, uwakilishi wa kisheria, na kukata rufaa dhidi ya hukumu au adhabu.",
        ],
      },
      steps: {
        en: [
          "Write down what happened, who was involved, and any police station, OB number or court file reference.",
          "If someone is in custody, contact family and an advocate immediately; do not sign statements you do not understand.",
          "For victims, seek medical care first, keep treatment records, and report to the nearest police station.",
        ],
        sw: [
          "Andika kilichotokea, waliohusika, na kituo cha polisi, namba ya OB au kumbukumbu ya kesi mahakamani.",
          "Ikiwa mtu yuko rumande, wasiliana na familia na wakili mara moja; usisaini taarifa usizoielewa.",
          "Kwa waathiriwa, pata matibabu kwanza, weka kumbukumbu za matibabu, na toa taarifa kituo cha polisi kilicho karibu.",
        ],
      },
      help: {
        en: [
          "Kenya Police emergency lines 999, 112 or 911; ask for the OB number when reporting.",
          "Office of the Director of Public Prosecutions (ODPP) — prosecution and victim liaison.",
          "National Legal Aid Service (LAS) and FIDA-Kenya — legal support for accused persons and victims.",
        ],
        sw: [
          "Namba za dharura za Polisi wa Kenya 999, 112 au 911; omba namba ya OB unaporipoti.",
          "Ofisi ya Mkurugenzi wa Mashtaka ya Umma (ODPP) — mashtaka na mawasiliano na waathiriwa.",
          "Huduma ya Kitaifa ya Msaada wa Kisheria (LAS) na FIDA-Kenya — msaada wa kisheria kwa watuhumiwa na waathiriwa.",
        ],
      },
    },
  },
  {
    id: "civil-law",
    name: { en: "Civil Law, Courts & Limitation of Actions", sw: "Sheria ya Madai, Mahakama na Kikomo cha Muda" },
    description: {
      en: "Civil suits, court procedure, evidence, time limits for filing claims, small claims and appeals.",
      sw: "Kesi za madai, utaratibu wa mahakama, ushahidi, muda wa kuwasilisha madai, madai madogo na rufaa.",
    },
    keywords: [
      "civil", "civil suit", "lawsuit", "sue", "suing", "mahakama", "kesi", "madai",
      "plaintiff", "defendant", "damages", "fidia", "injunction", "jurisdiction",
      "pleadings", "judgment", "decree", "execution", "limitation", "time limit",
      "kikomo cha muda", "small claims", "madai madogo", "affidavit", "jurat",
      "commissioner for oaths", "summons", "contract dispute", "tort", "negligence",
      "defamation", "compensation",
    ],
    sourceIds: [
      "constitution-ke-2010", "civil-procedure-act", "limitation-of-actions-act",
      "evidence-act", "small-claims-court-act-2016", "legal-aid-act-2016",
      "oaths-statutory-declarations-act",
    ],
    guide: {
      overview: {
        en: "Civil law deals with disputes between people — contracts, debts, property, torts and family claims. The Civil Procedure Act sets court process, the Evidence Act governs proof, and the Limitation of Actions Act sets deadlines for filing claims.",
        sw: "Sheria ya madai inashughulikia migogoro baina ya watu — mikataba, madeni, mali, makosa ya uzembe na madai ya familia. Sheria ya Utaratibu wa Madai inaweka mchakato wa mahakama, Sheria ya Ushahidi inatawala uthibitisho, na Sheria ya Kikomo cha Muda inaweka muda wa kuwasilisha madai.",
      },
      rights: {
        en: [
          "File a claim within the limitation period: generally six years for contract, three years for tort, and twelve years to recover land.",
          "Time may be extended for disability, fraud, mistake or ignorance of material facts — get advice quickly because delay can bar your claim.",
          "Claims up to KES 1,000,000 are handled by the Small Claims Court under a simpler, faster procedure.",
        ],
        sw: [
          "Wasilisha madai ndani ya muda uliowekwa: kwa kawaida miaka sita kwa mkataba, mitatu kwa makosa ya uzembe, na kumi na mbili kurejesha ardhi.",
          "Muda unaweza kuongezwa kwa ulemavu, udanganyifu, kosa au kutojua ukweli muhimu — tafuta ushauri haraka kwa sababu kuchelewa kunaweza kuzuia madai yako.",
          "Madai hadi KES 1,000,000 yanasikilizwa na Mahakama ya Madai Madogo kwa utaratibu rahisi na wa haraka.",
        ],
      },
      steps: {
        en: [
          "Confirm the date the claim arose and check the limitation period before doing anything else.",
          "Send a written demand and collect documents: contracts, receipts, messages, photos and witness details.",
          "File in the correct court (Small Claims Court, Magistrates' Court or High Court) or use mediation or arbitration where agreed.",
        ],
        sw: [
          "Thibitisha tarehe madai yalipotokea na angalia kikomo cha muda kabla ya kufanya chochote.",
          "Tuma madai kwa maandishi na kusanya nyaraka: mikataba, risiti, ujumbe, picha na taarifa za mashahidi.",
          "Wasilisha mahakamani sahihi (Mahakama ya Madai Madogo, Mahakama ya Hakimu Mkazi au Mahakama Kuu) au tumia upatanisho au usuluhishi ikiwa mlikubaliana.",
        ],
      },
      help: {
        en: [
          "Judiciary of Kenya — court registries and Small Claims Court registries.",
          "National Legal Aid Service (LAS) — help for indigent litigants.",
          "Kenya Law — Civil Procedure Act, Evidence Act and Limitation of Actions Act.",
        ],
        sw: [
          "Mahakama ya Kenya — kaunta za mahakama na Mahakama ya Madai Madogo.",
          "Huduma ya Kitaifa ya Msaada wa Kisheria (LAS) — msaada kwa mlalamikaji asiye na uwezo.",
          "Kenya Law — Sheria ya Utaratibu wa Madai, Sheria ya Ushahidi na Sheria ya Kikomo cha Muda.",
        ],
      },
    },
  },
  {
    id: "human-rights-access-justice",
    name: { en: "Human Rights, Legal Aid & Access to Justice", sw: "Haki za Binadamu, Msaada wa Kisheria na Upatikanaji wa Haki" },
    description: {
      en: "Legal representation for indigent persons, legal aid, human rights advocacy, complaints and access to courts.",
      sw: "Uwakilishi wa kisheria kwa wasiojiweza, msaada wa kisheria, utetezi wa haki za binadamu, malalamiko na upatikanaji wa mahakama.",
    },
    keywords: [
      "human rights", "rights", "legal aid", "access to justice", "lawyer", "advocate",
      "legal representation", "pro bono", "rights violation", "haki za binadamu", "haki",
      "msaada wa kisheria", "wakili", "upatikanaji wa haki", "paralegal", "legal clinic",
      "can't afford a lawyer", "sina pesa za wakili", "free lawyer", "wakili wa bure",
      "know your rights", "ujue haki zako", "justice", "haki",
    ],
    sourceIds: [
      "constitution-ke-2010", "legal-aid-act-2016", "small-claims-court-act-2016",
      "knchr-act-2011", "access-to-information-act-2016",
      "commission-administrative-justice-act-2011",
    ],
    guide: {
      overview: {
        en: "The Constitution guarantees access to justice and the Legal Aid Act, 2016 establishes the National Legal Aid Service (LAS) to provide legal awareness, advice, representation and alternative dispute resolution for indigent persons. Human rights bodies like KNCHR and CAJ handle complaints against public bodies.",
        sw: "Katiba inahakikisha upatikanaji wa haki na Sheria ya Msaada wa Kisheria ya 2016 inaanzisha Huduma ya Kitaifa ya Msaada wa Kisheria (LAS) kutoa uelimishaji wa kisheria, ushauri, uwakilishi na utatuzi wa migogoro kwa njia mbadala kwa wasiojiweza. Taasisi za haki za binadamu kama KNCHR na CAJ zinashughulikia malalamiko dhidi ya taasisi za umma.",
      },
      rights: {
        en: [
          "An accused person facing a serious offence and unable to afford an advocate has a right to legal representation at the State's expense.",
          "Indigent persons may qualify for free legal aid from LAS or accredited legal aid providers.",
          "Every person has the right to access courts, and the Small Claims Court and legal aid help reduce the cost of justice.",
        ],
        sw: [
          "Mtuhumiwa anayekabiliwa na kosa zito na asiyeweza kumudu wakili ana haki ya uwakilishi wa kisheria kwa gharama ya Serikali.",
          "Wasiojiweza wanaweza kustahili msaada wa kisheria wa bure kutoka LAS au watoa huduma walioidhinishwa.",
          "Kila mtu ana haki ya kufikia mahakama, na Mahakama ya Madai Madogo na msaada wa kisheria hupunguza gharama za haki.",
        ],
      },
      steps: {
        en: [
          "Gather your documents and write a short timeline of the problem and what outcome you want.",
          "Visit the nearest LAS office, court user committee, FIDA, or legal aid clinic and ask for an assessment of your eligibility.",
          "For rights violations or maladministration, file a written complaint with KNCHR, CAJ or the relevant body and keep proof of delivery.",
        ],
        sw: [
          "Kusanya nyaraka zako na andika mfuatano mfupi wa tatizo na matokeo unayotaka.",
          "Tembelea ofisi ya LAS iliyo karibu, kamati ya watumiaji wa mahakama, FIDA au kliniki ya msaada wa kisheria na omba tathmini ya kustahili kwako.",
          "Kwa ukiukaji wa haki au utawala mbaya, wasilisha malalamiko kwa maandishi kwa KNCHR, CAJ au taasisi husika na weka uthibitisho wa kuwasilisha.",
        ],
      },
      help: {
        en: [
          "National Legal Aid Service (LAS) — free legal advice, representation and ADR for eligible persons.",
          "FIDA-Kenya and Kituo Cha Sheria — legal aid clinics and representation.",
          "KNCHR and CAJ — complaints about human rights violations and maladministration.",
        ],
        sw: [
          "Huduma ya Kitaifa ya Msaada wa Kisheria (LAS) — ushauri, uwakilishi na utatuzi wa bure kwa wanaostahili.",
          "FIDA-Kenya na Kituo Cha Sheria — kliniki za msaada wa kisheria na uwakilishi.",
          "KNCHR na CAJ — malalamiko ya ukiukaji wa haki za binadamu na utawala mbaya.",
        ],
      },
    },
  },
  {
    id: "administrative-law",
    name: { en: "Administrative Justice & Access to Information", sw: "Haki za Kiutawala na Upatikanaji wa Taarifa" },
    description: {
      en: "Fair administrative action, written reasons, judicial review, ombudsman complaints and access to public information.",
      sw: "Utawala wa haki, sababu kwa maandishi, mapitio ya mahakama, malalamiko kwa mwakilishi wa umma na upatikanaji wa taarifa za umma.",
    },
    keywords: [
      "administrative", "administrative action", "ombudsman", "maladministration",
      "judicial review", "fair hearing", "reasons", "government agency", "public office",
      "county government", "access to information", "utawala", "haki za kiutawala",
      "maamuzi", "malalamiko ya utawala", "habari", "taarifa", "rti", "caj",
      "permit denied", "licence refused", "public body", "redress", "ultra vires",
    ],
    sourceIds: [
      "fair-administrative-action-act-2015", "commission-administrative-justice-act-2011",
      "access-to-information-act-2016", "constitution-ke-2010",
    ],
    guide: {
      overview: {
        en: "The Fair Administrative Action Act, 2015 requires public bodies to act lawfully, reasonably, fairly and within a reasonable time. CAJ handles maladministration complaints, and the Access to Information Act, 2016 gives the public a right to information held by public bodies.",
        sw: "Sheria ya Utawala wa Haki ya 2015 inahitaji taasisi za umma kutenda kwa sheria, busara, haki na ndani ya muda unaofaa. CAJ inashughulikia malalamiko ya utawala mbaya, na Sheria ya Upatikanaji wa Taarifa ya 2016 inampa umma haki ya taarifa zinazoshikiliwa na taasisi za umma.",
      },
      rights: {
        en: [
          "You have the right to be heard before an adverse decision and to receive written reasons for administrative action.",
          "You may request information held by a public body; the body must respond within 21 days unless an exemption applies.",
          "You may apply to the High Court for judicial review of an unlawful, unfair or unreasonable decision, or complain to CAJ.",
        ],
        sw: [
          "Una haki ya kusikilizwa kabla ya uamuzi mbaya na kupata sababu za maandishi za kitendo cha kiutawala.",
          "Unaweza kuomba taarifa zinazoshikiliwa na taasisi ya umma; taasisi lazima ijibu ndani ya siku 21 isipokuwa kuna msamaha wa kisheria.",
          "Unaweza kuomba Mahakama Kuu kufanya mapitio ya uamuzi usio halali, usio wa haki au usio na busara, au kulalamika CAJ.",
        ],
      },
      steps: {
        en: [
          "Put your request or complaint in writing, keep proof of delivery, and record key dates and reference numbers.",
          "Ask for written reasons for the decision and for any internal review or appeal procedure.",
          "If unsatisfied, complain to CAJ or file for judicial review promptly — time limits are short, so seek legal advice early.",
        ],
        sw: [
          "Weka ombi au malalamiko kwa maandishi, weka uthibitisho wa kuwasilisha, na kumbuka tarehe muhimu na namba za kumbukumbu.",
          "Omba sababu za maandishi za uamuzi na utaratibu wowote wa mapitio au rufaa ya ndani.",
          "Bila kuridhika, lalamika CAJ au wasilisha maombi ya mapitio ya mahakama haraka — muda ni mfupi, hivyo tafuta ushauri mapema.",
        ],
      },
      help: {
        en: [
          "Commission on Administrative Justice (CAJ / Ombudsman) — maladministration complaints.",
          "High Court Judicial Review Division — review of administrative decisions.",
          "Public body information access officers — requests under the Access to Information Act.",
        ],
        sw: [
          "Tume ya Haki za Kiutawala (CAJ / Mwakilishi wa Umma) — malalamiko ya utawala mbaya.",
          "Kitengo cha Mapitio ya Mahakama cha Mahakama Kuu — mapitio ya maamuzi ya kiutawala.",
          "Maafisa wa taarifa wa taasisi za umma — maombi chini ya Sheria ya Upatikanaji wa Taarifa.",
        ],
      },
    },
  },
  {
    id: "electoral-law",
    name: { en: "Electoral Law & Political Parties", sw: "Sheria za Uchaguzi na Vyama vya Siasa" },
    description: {
      en: "Voter registration, nominations, campaigns, election petitions, election offences, IEBC oversight and party regulation.",
      sw: "Usajili wa wapiga kura, uteuzi, kampeni, kesi za uchaguzi, makosa ya uchaguzi, usimamizi wa IEBC na udhibiti wa vyama.",
    },
    keywords: [
      "election", "elections", "vote", "voter", "voting", "iebc", "candidate",
      "nomination", "campaign", "political party", "ballot", "uchaguzi", "kura",
      "mpiga kura", "mgombea", "chama cha siasa", "kampeni", "uchaguzi mkuu",
      "voter register", "election petition", "kesi ya uchaguzi", "polling station",
      "presiding officer", "tallying", "by-election", "party nominations",
      "campaign financing", "election offence", "rigging",
    ],
    sourceIds: ["elections-act-2011", "iebc-act-2011", "political-parties-act-2011", "constitution-ke-2010"],
    guide: {
      overview: {
        en: "The Constitution and the Elections Act, 2011 govern the electoral system, voter registration and election disputes. The IEBC administers elections, and the Political Parties Act, 2011 regulates party registration, nominations, funding and disputes.",
        sw: "Katiba na Sheria ya Uchaguzi ya 2011 zinatawala mfumo wa uchaguzi, usajili wa wapiga kura na migogoro ya uchaguzi. IEBC inasimamia uchaguzi, na Sheria ya Vyama vya Siasa ya 2011 inadhibiti usajili wa vyama, uteuzi, ufadhili na migogoro.",
      },
      rights: {
        en: [
          "Every Kenyan citizen aged 18 or older has the right to vote and to be registered as a voter.",
          "Election disputes must be filed within the strict timelines set by the Elections Act and the Constitution; late petitions are struck out.",
          "Parties must follow fair nomination rules; candidates and voters may complain to the IEBC or the Political Parties Disputes Tribunal.",
        ],
        sw: [
          "Kila raia wa Kenya mwenye umri wa miaka 18 au zaidi ana haki ya kupiga kura na kusajiliwa kama mpiga kura.",
          "Migogoro ya uchaguzi lazima iwasilishwe ndani ya muda mkali uliowekwa na Sheria ya Uchaguzi na Katiba; kesi zilizochelewa hufutwa.",
          "Vyama lazima vifuate kanuni za haki za uteuzi; wagombea na wapiga kura wanaweza kulalamika IEBC au Baraza la Migogoro ya Vyama vya Siasa.",
        ],
      },
      steps: {
        en: [
          "Check your voter registration details on the IEBC portal and report errors early.",
          "For party nomination disputes, use the party's internal mechanism first, then the Political Parties Disputes Tribunal within the time allowed.",
          "For election result disputes, consult an advocate immediately — petitions have very short, strict deadlines and need specific evidence.",
        ],
        sw: [
          "Angalia taarifa zako za usajili wa mpiga kura kwenye mfumo wa IEBC na ripoti makosa mapema.",
          "Kwa migogoro ya uteuzi wa chama, tumia utaratibu wa ndani wa chama kwanza, kisha Baraza la Migogoro ya Vyama vya Siasa ndani ya muda ulioruhusiwa.",
          "Kwa migogoro ya matokeo ya uchaguzi, shauriana na wakili mara moja — kesi zina muda mfupi sana na zinahitaji ushahidi mahususi.",
        ],
      },
      help: {
        en: [
          "Independent Electoral and Boundaries Commission (IEBC) — voter registration and election management.",
          "Political Parties Disputes Tribunal — party nomination and membership disputes.",
          "Electoral and Boundaries Commission complaints and the High Court — election petitions.",
        ],
        sw: [
          "Tume Huru ya Uchaguzi na Mipaka (IEBC) — usajili wa wapiga kura na usimamizi wa uchaguzi.",
          "Baraza la Migogoro ya Vyama vya Siasa — migogoro ya uteuzi na uanachama wa chama.",
          "Malalamiko ya IEBC na Mahakama Kuu — kesi za uchaguzi.",
        ],
      },
    },
  },
  {
    id: "public-finance",
    name: { en: "Public Finance & Accountability", sw: "Fedha za Umma na Uwajibikaji" },
    description: {
      en: "National and county budgets, public revenue and borrowing, audit, accountability and public participation in finance.",
      sw: "Bajeti za kitaifa na kaunti, mapato na mikopo ya umma, ukaguzi, uwajibikaji na ushiriki wa umma katika fedha.",
    },
    keywords: [
      "public finance", "budget", "treasury", "revenue", "borrowing", "debt",
      "audit", "auditor general", "county revenue", "public money", "ifmis",
      "bajeti", "fedha za umma", "hazina", "mapato ya umma", "ukaguzi",
      "deni la umma", "mikopo ya umma", "accounting officer", "budget cycle",
      "county budget", "finance bill", "appropriation", "exchequer", "pfm",
    ],
    sourceIds: ["public-finance-management-act-2012", "public-procurement-act-2015", "constitution-ke-2010"],
    guide: {
      overview: {
        en: "The Public Financial Management Act, 2012 gives effect to the constitutional rules on public money at national and county level. It covers budget preparation, revenue collection, expenditure control, borrowing, accounting and audit.",
        sw: "Sheria ya Usimamizi wa Fedha za Umma ya 2012 inatekeleza kanuni za kikatiba kuhusu fedha za umma katika ngazi ya kitaifa na kaunti. Inashughulikia utayarishaji wa bajeti, ukusanyaji wa mapato, udhibiti wa matumizi, mikopo, uhasibu na ukaguzi.",
      },
      rights: {
        en: [
          "The public has the right to participate in budget-making and to access information about public revenue and expenditure.",
          "Public money may only be spent as authorised by law and on purposes approved by Parliament or a county assembly.",
          "The Auditor-General audits public entities and reports findings to Parliament or the county assembly.",
        ],
        sw: [
          "Umma una haki ya kushiriki katika utayarishaji wa bajeti na kupata taarifa kuhusu mapato na matumizi ya umma.",
          "Fedha za umma zinaweza kutumika tu kama sheria inavyoruhusu na kwa madhumuni yaliyoidhinishwa na Bunge au bunge la kaunti.",
          "Mkaguzi Mkuu wa Hesabu za Serikali hukagua taasisi za umma na kuwasilisha matokeo Bungeni au bungeni la kaunti.",
        ],
      },
      steps: {
        en: [
          "Check the budget documents, county integrated development plan and audit reports published by the relevant government body.",
          "Submit written comments or attend public participation forums when the budget or finance bill is being considered.",
          "Report suspected misuse of public funds to the Auditor-General, EACC or the relevant county assembly committee.",
        ],
        sw: [
          "Angalia nyaraka za bajeti, mpango jumuishi wa maendeleo wa kaunti na ripoti za ukaguzi zilizochapishwa na taasisi husika.",
          "Wasilisha maoni kwa maandishi au hudhuria vikao vya ushiriki wa umma wakati bajeti au mswada wa fedha unapojadiliwa.",
          "Ripoti matumizi mabaya ya fedha za umma kwa Mkaguzi Mkuu, EACC au kamati husika ya bunge la kaunti.",
        ],
      },
      help: {
        en: [
          "Office of the Auditor-General — public expenditure audits.",
          "Ethics and Anti-Corruption Commission (EACC) — corruption and abuse of office complaints.",
          "Parliamentary Public Accounts Committee and county assemblies — oversight of public funds.",
        ],
        sw: [
          "Ofisi ya Mkaguzi Mkuu wa Hesabu za Serikali — ukaguzi wa matumizi ya umma.",
          "Tume ya Maadili na Kupambana na Rushwa (EACC) — malalamiko ya rushwa na matumizi mabaya ya ofisi.",
          "Kamati ya Hesabu za Umma ya Bunge na mabunge ya kaunti — usimamizi wa fedha za umma.",
        ],
      },
    },
  },
  {
    id: "public-procurement",
    name: { en: "Public Procurement & Asset Disposal", sw: "Ununuzi wa Umma na Uuzaji wa Mali" },
    description: {
      en: "Government tenders, procurement methods, supplier rights, bid challenges and review of procurement decisions.",
      sw: "Zabuni za serikali, mbinu za ununuzi, haki za wasambazaji, kupinga zabuni na mapitio ya maamuzi ya ununuzi.",
    },
    keywords: [
      "procurement", "tender", "bid", "bidding", "supplier", "contract award",
      "ppra", "public procurement", "tender committee", "request for proposals",
      "rfp", "quotation", "direct procurement", "zabuni", "ununuzi wa umma",
      "manunuzi", "zabuni ya umma", "wasambazaji", "msambazaji", "kupinga zabuni",
      "procurement review", "asset disposal", "auction", "government contract",
      "lpo", "tender security", "bid bond", "performance bond",
    ],
    sourceIds: ["public-procurement-act-2015", "public-finance-management-act-2012", "constitution-ke-2010"],
    guide: {
      overview: {
        en: "The Public Procurement and Asset Disposal Act, 2015 requires public bodies to procure goods, works and services through open, competitive and transparent procedures. It regulates tendering, contract awards, asset disposal and review of procurement complaints.",
        sw: "Sheria ya Ununuzi wa Umma na Uuzaji wa Mali ya 2015 inahitaji taasisi za umma kununua bidhaa, kazi na huduma kupitia taratibu za wazi, shindani na uwazi. Inadhibiti zabuni, utoaji wa kandarasi, uuzaji wa mali na mapitio ya malalamiko ya ununuzi.",
      },
      rights: {
        en: [
          "Tenderers must receive equal treatment, timely information and a fair opportunity to participate.",
          "An aggrieved bidder may seek review by the Public Procurement Review Board within the statutory period.",
          "Procurement and asset disposal must follow the Act, regulations and constitutional values of transparency and accountability.",
        ],
        sw: [
          "Wazabunishaji lazima wapewe matibabu sawa, taarifa kwa wakati na nafasi ya haki ya kushiriki.",
          "Mzabunishaji aliyeathirika anaweza kuomba mapitio na Baraza la Mapitio ya Ununuzi wa Umma ndani ya muda uliowekwa.",
          "Ununuzi na uuzaji wa mali lazima ufuate Sheria, kanuni na maadili ya Katiba ya uwazi na uwajibikaji.",
        ],
      },
      steps: {
        en: [
          "Download the tender documents, check eligibility, deadlines and security requirements, and submit a compliant bid on time.",
          "If disqualified or unsuccessful, request a written debriefing and keep copies of all correspondence.",
          "File a review application promptly (or seek advice on the applicable timeline) and consider judicial review for breaches of fair procedure.",
        ],
        sw: [
          "Pakua nyaraka za zabuni, angalia sifa, muda na mahitaji ya dhamana, na wasilisha zabuni inayozingatia masharti kwa wakati.",
          "Ukiondolewa au kushindwa, omba maelezo kwa maandishi na weka nakala za mawasiliano yote.",
          "Wasilisha maombi ya mapitio haraka (au tafuta ushauri kuhusu muda) na fikiria mapitio ya mahakama kwa ukiukaji wa utaratibu wa haki.",
        ],
      },
      help: {
        en: [
          "Public Procurement Regulatory Authority (PPRA) — procurement rules and compliance.",
          "Public Procurement Review Board — review of procurement decisions.",
          "Office of the Auditor-General — audit of public spending.",
        ],
        sw: [
          "Mamlaka ya Udhibiti wa Ununuzi wa Umma (PPRA) — kanuni na uzingatiaji wa ununuzi.",
          "Baraza la Mapitio ya Ununuzi wa Umma — mapitio ya maamuzi ya ununuzi.",
          "Ofisi ya Mkaguzi Mkuu wa Hesabu za Serikali — ukaguzi wa matumizi ya umma.",
        ],
      },
    },
  },
]
