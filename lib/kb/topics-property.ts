import type { LegalTopic } from "./taxonomy-types"

export const PROPERTY_TOPICS: LegalTopic[] = [
  {
    id: "land-property",
    name: { en: "Land, Property & Tenancy", sw: "Ardhi, Mali na Upangaji" },
    description: {
      en: "Land ownership and registration, leases, tenancy, rent, eviction, deposits and property disputes.",
      sw: "Umiliki na usajili wa ardhi, ukodishaji, upangaji, kodi, kuhama, amana na migogoro ya mali.",
    },
    keywords: [
      "land", "property", "plot", "title", "title deed", "deed", "lease", "tenancy",
      "tenant", "landlord", "rent", "eviction", "evict", "deposit", "house", "flat",
      "premises", "apartment", "caveat", "transfer", "conveyance", "survey", "boundary",
      "occupation", "rates", "ardhi", "kiwanja", "shamba", "nyumba", "mpangaji",
      "mmiliki", "kodisha", "kukodisha", "kodi", "pango", "amana", "kuhama",
      "kufukuzwa kwenye nyumba", "umiliki", "hati ya ardhi", "mpaka", "rent arrears",
      "deni la kodi", "notice to vacate", "vacate", "lease agreement", "deposit refund",
    ],
    sourceIds: [
      "land-act-2012", "land-registration-act-2012", "rent-restriction-act",
      "landlord-tenant-shops-act", "community-land-act-2016",
      "limitation-of-actions-act", "constitution-ke-2010",
    ],
    guide: {
      overview: {
        en: "Land in Kenya is governed by the Constitution, the Land Act, 2012 and the Land Registration Act, 2012. Residential tenancies are mainly governed by the Rent Restriction Act (Cap. 296), while the Landlord and Tenant (Shops, Hotels and Catering Establishments) Act protects business tenants. Community land is held under the Community Land Act, 2016.",
        sw: "Ardhi nchini Kenya inatawaliwa na Katiba, Sheria ya Ardhi ya 2012 na Sheria ya Usajili wa Ardhi ya 2012. Upangaji wa makazi hasa unatawaliwa na Sheria ya Kuzuia Kodi (Cap. 296), wakati Sheria ya Wapangaji na Wamiliki (Maduka, Hoteli na Mikahawa) inalinda wapangaji wa biashara. Ardhi ya jamii inamilikiwa chini ya Sheria ya Ardhi ya Jamii ya 2016.",
      },
      rights: {
        en: [
          "A tenant must receive proper written notice before eviction; self-help eviction (locking out a tenant or throwing out belongings) is unlawful.",
          "Rent may only be increased in accordance with the law, and a tenant may challenge excessive or unlawful charges.",
          "A buyer or owner should search the land register, confirm the title, and ensure the transaction is in writing and registered.",
        ],
        sw: [
          "Mpangaji lazima apate taarifa ya maandishi kabla ya kuhama; kumfukuza mpangaji kwa nguvu (kufunga mlango au kutupa mali nje) ni kinyume cha sheria.",
          "Kodi inaweza kuongezwa tu kwa mujibu wa sheria, na mpangaji anaweza kupinga malipo ya kupindukia au yasiyo halali.",
          "Mnunuzi au mmiliki anapaswa kupekua rejista ya ardhi, kuthibitisha hati, na kuhakikisha muamala uko kwa maandishi na umesajiliwa.",
        ],
      },
      steps: {
        en: [
          "Keep the tenancy agreement, rent receipts, payment messages, deposit records and any notices in writing.",
          "If a dispute arises, write to the landlord or tenant setting out the issue and remedy sought, and keep a copy.",
          "For eviction or rent disputes, seek advice from legal aid or an advocate and file at the Rent Restriction Tribunal or Environment and Land Court where applicable.",
        ],
        sw: [
          "Weka mkataba wa upangaji, risiti za kodi, ujumbe wa malipo, kumbukumbu za amana na taarifa zozote kwa maandishi.",
          "Mgogoro ukizuka, mwandikie mmiliki au mpangaji ukieleza suala na suluhisho linalotafutwa, na weka nakala.",
          "Kwa migogoro ya kufukuzwa au kodi, tafuta ushauri kwa msaada wa kisheria au wakili na wasilisha Baraza la Kuzuia Kodi au Mahakama ya Mazingira na Ardhi inapohitajika.",
        ],
      },
      help: {
        en: [
          "Ministry of Lands and National Land Commission — land registries and administration.",
          "Rent Restriction Tribunal and Environment and Land Court — landlord-tenant and land disputes.",
          "National Legal Aid Service (LAS) — free legal support for eligible tenants.",
        ],
        sw: [
          "Wizara ya Ardhi na Tume ya Kitaifa ya Ardhi — rejista za ardhi na utawala.",
          "Baraza la Kuzuia Kodi na Mahakama ya Mazingira na Ardhi — migogoro ya upangaji na ardhi.",
          "Huduma ya Kitaifa ya Msaada wa Kisheria (LAS) — msaada wa bure wa kisheria kwa wapangaji wanaostahili.",
        ],
      },
    },
  },
  {
    id: "community-land-natural-resources",
    name: { en: "Community Land & Natural Resources", sw: "Ardhi ya Jamii na Maliasili" },
    description: {
      en: "Community land ownership, customary tenure, natural resources (water, forests, minerals) and benefit sharing.",
      sw: "Umiliki wa ardhi ya jamii, umiliki wa kimila, maliasili (maji, misitu, madini) na mgawanyo wa manufaa.",
    },
    keywords: [
      "community land", "community", "customary land", "ancestral land", "trust land",
      "group ranch", "grazing", "natural resources", "minerals", "oil", "gas", "sand",
      "water", "forest", "benefit sharing", "ardhi ya jamii", "ardhi ya kijamii",
      "ardhi ya babu na kaka", "maliasili", "rasilimali", "jamii", "machungani",
      "mifugo", "madini", "mchanga", "mafuta", "gesi", "maji", "msitu", "misitu",
      "customary", "community title", "land adjudication",
    ],
    sourceIds: [
      "community-land-act-2016", "land-act-2012", "water-act-2016",
      "forest-conservation-act-2016", "emca-1999", "constitution-ke-2010",
    ],
    guide: {
      overview: {
        en: "The Community Land Act, 2016 sets out how community land is identified, registered and managed. Communities own land through a registered community, an elected committee and a community assembly, and hold natural resources subject to the Constitution and sector laws such as the Water Act and Forest Conservation Act.",
        sw: "Sheria ya Ardhi ya Jamii ya 2016 inaeleza jinsi ardhi ya jamii inavyotambuliwa, kusajiliwa na kusimamiwa. Jamii inamiliki ardhi kupitia jamii iliyosajiliwa, kamati iliyochaguliwa na mkutano wa jamii, na inamiliki maliasili kwa mujibu wa Katiba na sheria kama Sheria ya Maji na Sheria ya Uhifadhi wa Misitu.",
      },
      rights: {
        en: [
          "Community land is vested in the community and must be managed transparently through the community assembly and committee.",
          "Before community land is converted or allocated, the law requires public participation and approval by the county assembly.",
          "Communities are entitled to benefit sharing from natural resources and to compensation for displacement.",
        ],
        sw: [
          "Ardhi ya jamii inamilikiwa na jamii na lazima isimamiwe kwa uwazi kupitia mkutano wa jamii na kamati.",
          "Kabla ardhi ya jamii kubadilishwa au kugawanywa, sheria inahitaji ushiriki wa umma na idhini ya bunge la kaunti.",
          "Jamii zina haki ya mgawanyo wa manufaa kutoka kwa maliasili na fidia kwa kuhamishwa.",
        ],
      },
      steps: {
        en: [
          "Check whether the land has been registered as community land and who the registered officials are.",
          "Attend community assembly meetings and keep minutes, resolutions and notices about land or resource deals.",
          "For disputes, use the community dispute mechanism first, then the Environment and Land Court; report illegal logging, pollution or water diversion to NEMA and the relevant authority.",
        ],
        sw: [
          "Angalia ikiwa ardhi imesajiliwa kama ardhi ya jamii na wanakamati waliosajiliwa ni nani.",
          "Hudhuria mikutano ya jamii na weka kumbukumbu, maazimio na taarifa kuhusu mikataba ya ardhi au maliasili.",
          "Kwa migogoro, tumia utaratibu wa jamii kwanza, kisha Mahakama ya Mazingira na Ardhi; ripoti ukataji haramu wa miti, uchafuzi au mkengeuko wa maji kwa NEMA na mamlaka husika.",
        ],
      },
      help: {
        en: [
          "Ministry of Lands and National Land Commission — community land registration and land administration.",
          "National Environment Management Authority (NEMA) — environmental complaints.",
          "Water Resources Authority and Kenya Forest Service — water and forest permits and enforcement.",
        ],
        sw: [
          "Wizara ya Ardhi na Tume ya Kitaifa ya Ardhi — usajili wa ardhi ya jamii na utawala wa ardhi.",
          "Mamlaka ya Kitaifa ya Usimamizi wa Mazingira (NEMA) — malalamiko ya mazingira.",
          "Mamlaka ya Rasilimali za Maji na Huduma ya Misitu ya Kenya — vibali na utekelezaji wa maji na misitu.",
        ],
      },
    },
  },
  {
    id: "succession",
    name: { en: "Succession, Wills & Inheritance", sw: "Mirathi, Wosia na Urithi" },
    description: {
      en: "Wills, intestate succession, letters of administration, probate, dependants' claims, estate distribution and burial disputes.",
      sw: "Wosia, mirathi bila wosia, barua za usimamizi, uthibitisho wa wosia, madai ya wategemezi, mgawanyo wa mirathi na migogoro ya mazishi.",
    },
    keywords: [
      "succession", "inheritance", "inherit", "will", "testament", "executor",
      "administrator", "probate", "intestate", "estate", "deceased", "dependant",
      "dependency", "mirathi", "urithi", "wosia", "mrithi", "marehemu", "kifo",
      "letters of administration", "grant", "burial", "mazishi", "widow", "widower",
      "beneficiary", "spouse share", "children share", "estate", "mali ya marehemu",
    ],
    sourceIds: [
      "law-of-succession-act", "matrimonial-property-act-2013", "children-act-2022",
      "land-act-2012", "constitution-ke-2010",
    ],
    guide: {
      overview: {
        en: "The Law of Succession Act governs wills, intestate succession and administration of estates. A valid will must be signed and attested; where there is no will, the Act sets out who inherits and in what shares, and dependants may apply for reasonable provision.",
        sw: "Sheria ya Mirathi inatawala wosia, mirathi bila wosia na usimamizi wa mali ya marehemu. Wosia halali lazima usainiwe na kuthibitishwa; bila wosia, Sheria inaeleza nani anarithi na kwa sehemu gani, na wategemezi wanaweza kuomba matunzo ya kiasi kinachofaa.",
      },
      rights: {
        en: [
          "Spouses, children and other dependants have rights to a share of the estate; the matrimonial home and household goods receive special protection.",
          "A will made under undue influence, fraud or when the maker lacked capacity can be challenged in court.",
          "An executor or administrator must obtain a grant of probate or letters of administration before distributing estate assets.",
        ],
        sw: [
          "Wanandoa, watoto na wategemezi wengine wana haki ya sehemu ya mirathi; nyumba ya ndoa na mali za nyumbani zinalindwa hasa.",
          "Wosia uliofanywa kwa shinikizo, udanganyifu au wakati mfanyaji hakuwa na uwezo unaweza kupingwa mahakamani.",
          "Msimamizi wa wosia au msimamizi wa mirathi lazima apate kibali cha uthibitisho wa wosia au barua za usimamizi kabla ya kugawanya mali za marehemu.",
        ],
      },
      steps: {
        en: [
          "Obtain the death certificate and list all assets, liabilities, bank accounts, land and businesses of the deceased.",
          "Search for a will, identify the executor and family members, and apply for a grant in the High Court (or magistrates' court for small estates).",
          "Keep an inventory of the estate; do not distribute assets before the grant is issued, and consult an advocate if family members disagree.",
        ],
        sw: [
          "Pata cheti cha kifo na uorodheshe mali zote, madeni, akaunti za benki, ardhi na biashara za marehemu.",
          "Tafuta wosia, tambua msimamizi na wanafamilia, na omba kibali Mahakama Kuu (au mahakama ya hakimu kwa mirathi ndogo).",
          "Weka orodha ya mirathi; usigawanye mali kabla ya kibali kutolewa, na shauriana na wakili wanafamilia wasikubaliane.",
        ],
      },
      help: {
        en: [
          "High Court Probate and Administration Registry — grants of representation.",
          "Public Trustee — administration of estates for vulnerable beneficiaries.",
          "National Legal Aid Service (LAS) — legal support for eligible applicants.",
        ],
        sw: [
          "Kaunta ya Uthibitisho na Usimamizi wa Mirathi ya Mahakama Kuu — vibali vya uwakilishi.",
          "Msimamizi wa Umma (Public Trustee) — usimamizi wa mirathi kwa wanufaika walio katika mazingira magumu.",
          "Huduma ya Kitaifa ya Msaada wa Kisheria (LAS) — msaada wa kisheria kwa waombaji wanaostahili.",
        ],
      },
    },
  },
  {
    id: "environment",
    name: { en: "Environmental Law, Water & Climate", sw: "Sheria ya Mazingira, Maji na Hali ya Hewa" },
    description: {
      en: "Environmental impact assessment, pollution, waste, water and forest protection, climate change obligations and NEMA enforcement.",
      sw: "Tathmini ya athari kwa mazingira, uchafuzi, taka, ulinzi wa maji na misitu, wajibu wa mabadiliko ya hali ya hewa na utekelezaji wa NEMA.",
    },
    keywords: [
      "environment", "environmental", "pollution", "eia", "assessment", "waste",
      "dumping", "river", "water", "forest", "trees", "climate", "carbon", "conservation",
      "noise", "nema", "discharge", "effluent", "plastic", "mazingira", "uchafuzi",
      "taka", "mto", "maji", "msitu", "misitu", "hali ya hewa", "hewa", "kelele",
      "uhifadhi", "mabadiliko ya tabia nchi", "miti", "quarry", "air quality",
      "wetland", "biodiversity", "carbon credits",
    ],
    sourceIds: [
      "emca-1999", "climate-change-act-2016", "water-act-2016",
      "forest-conservation-act-2016", "constitution-ke-2010",
    ],
    guide: {
      overview: {
        en: "The Environmental Management and Co-ordination Act, 1999 (EMCA) establishes NEMA, requires environmental impact assessment for many projects and controls pollution. The Climate Change Act, 2016, the Water Act, 2016 and the Forest Conservation and Management Act, 2016 add sector-specific rules.",
        sw: "Sheria ya Usimamizi na Uratibu wa Mazingira ya 1999 (EMCA) inaanzisha NEMA, inahitaji tathmini ya athari kwa mazingira kwa miradi mingi na inadhibiti uchafuzi. Sheria ya Mabadiliko ya Hali ya Hewa ya 2016, Sheria ya Maji ya 2016 na Sheria ya Uhifadhi na Usimamizi wa Misitu ya 2016 zinaongeza kanuni za kisekta.",
      },
      rights: {
        en: [
          "Everyone has a right to a clean and healthy environment, including protection from pollution and from projects without proper environmental approval.",
          "Members of the public may inspect environmental records, participate in EIA consultations and challenge licences that breach the law.",
          "Discharging pollutants, dumping waste or cutting protected forests without a licence is an offence and can be stopped by NEMA or the courts.",
        ],
        sw: [
          "Kila mtu ana haki ya mazingira safi na yenye afya, ikiwemo ulinzi dhidi ya uchafuzi na miradi bila idhini sahihi ya mazingira.",
          "Wananchi wanaweza kuchunguza kumbukumbu za mazingira, kushiriki mashauriano ya EIA na kupinga leseni zinazovunja sheria.",
          "Kutoa vichafuzi, kutupa taka au kukata misitu iliyolindwa bila leseni ni kosa na kunaweza kusimamishwa na NEMA au mahakama.",
        ],
      },
      steps: {
        en: [
          "Gather evidence: photos, videos, dates, times, location and names of the company or project involved.",
          "Report the pollution or unlicensed activity to NEMA and the county environment office in writing and keep the acknowledgement.",
          "For urgent harm, seek an advocate or public interest organisation to apply for orders; the Environment and Land Court hears environmental cases.",
        ],
        sw: [
          "Kusanya ushahidi: picha, video, tarehe, muda, mahali na majina ya kampuni au mradi unaohusika.",
          "Ripoti uchafuzi au shughuli zisizo na leseni kwa NEMA na ofisi ya mazingira ya kaunti kwa maandishi na weka uthibitisho.",
          "Kwa madhara ya haraka, tafuta wakili au shirika la maslahi ya umma kuomba amri; Mahakama ya Mazingira na Ardhi inasikiliza kesi za mazingira.",
        ],
      },
      help: {
        en: [
          "National Environment Management Authority (NEMA) — EIA licences and pollution complaints.",
          "Water Resources Authority and Kenya Forest Service — water and forest permits.",
          "Environment and Land Court — environmental and climate litigation.",
        ],
        sw: [
          "Mamlaka ya Kitaifa ya Usimamizi wa Mazingira (NEMA) — leseni za EIA na malalamiko ya uchafuzi.",
          "Mamlaka ya Rasilimali za Maji na Huduma ya Misitu ya Kenya — vibali vya maji na misitu.",
          "Mahakama ya Mazingira na Ardhi — kesi za mazingira na hali ya hewa.",
        ],
      },
    },
  },
]
