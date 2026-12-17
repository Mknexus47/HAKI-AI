import type { LegalTopic } from "./taxonomy-types"

export const PEOPLE_TOPICS: LegalTopic[] = [
  {
    id: "employment-labour",
    name: { en: "Employment & Labour Rights", sw: "Ajira na Haki za Kazi" },
    description: {
      en: "Contracts of service, wages, leave, termination, unfair dismissal, workplace injuries and social security.",
      sw: "Mikataba ya kazi, mishahara, likizo, kukomeshwa, kufukuzwa isivyo haki, majeraha kazini na hifadhi ya jamii.",
    },
    keywords: [
      "employment", "employee", "employer", "job", "work", "salary", "wage", "wages",
      "dismissal", "dismissed", "fired", "termination", "terminated", "notice", "leave",
      "overtime", "redundancy", "severance", "contract of service", "payslip", "probation",
      "casual", "gratuity", "pension", "nssf", "shif", "workplace", "injury", "injured",
      "wiba", "safety", "ajira", "kazi", "mfanyakazi", "mwajiri", "mshahara", "mishahara",
      "kufukuzwa", "fukuzwa", "kukomesha", "likizo", "mkataba wa kazi", "jeraha kazini",
      "maternity", "paternity", "unpaid salary", "final pay", "notice pay",
    ],
    sourceIds: [
      "employment-act-2007", "labour-relations-act-2007",
      "employment-labour-relations-court-act-2011", "work-injury-benefits-act-2007",
      "occupational-safety-health-act-2007", "nssf-act-2013",
      "social-health-insurance-act-2023", "constitution-ke-2010",
    ],
    guide: {
      overview: {
        en: "The Employment Act, 2007 sets minimum terms for most employees: written contracts, itemised pay, leave, hours of work, notice and fair termination. The Employment and Labour Relations Court decides workplace disputes, and separate statutes cover work injuries, occupational safety, NSSF and SHIF.",
        sw: "Sheria ya Ajira ya 2007 inaweka masharti ya chini kwa wafanyakazi wengi: mkataba wa maandishi, mshahara ulioorodheshwa, likizo, saa za kazi, taarifa na kukomesha kwa haki. Mahakama ya Ajira na Mahusiano ya Kazi huamua migogoro ya kazini, na sheria tofauti zinashughulikia majeraha kazini, usalama kazini, NSSF na SHIF.",
      },
      rights: {
        en: [
          "Most employees must have a written contract, and wages must be paid in full with an itemised statement.",
          "Termination requires a valid and fair reason (misconduct, incapacity, redundancy or poor performance) and a fair procedure, including a hearing and notice or payment in lieu.",
          "An employee dismissed unfairly may complain to the Employment and Labour Relations Court within three years and may be awarded up to twelve months' gross wages.",
        ],
        sw: [
          "Wafanyakazi wengi lazima wawe na mkataba wa maandishi, na mishahara lazima ilipwe kikamilifu na taarifa iliyoorodheshwa.",
          "Kukomesha kazi kunahitaji sababu halali na ya haki (maadili mabaya, uzembe, upunguzaji wa kazi au utendaji duni) na utaratibu wa haki, ikiwemo kusikilizwa na taarifa au malipo badala ya taarifa.",
          "Mfanyakazi aliyefukuzwa isivyo haki anaweza kulalamika Mahakama ya Ajira na Mahusiano ya Kazi ndani ya miaka mitatu na anaweza kupewa hadi mishahara kumi na miwili ya jumla.",
        ],
      },
      steps: {
        en: [
          "Keep your contract, payslips, bank or M-Pesa records, leave requests and any disciplinary letters.",
          "If facing disciplinary action, attend meetings, request the allegations in writing and respond in writing.",
          "For unpaid wages or unfair dismissal, send a written demand, report to the labour office, then file at the Employment and Labour Relations Court.",
        ],
        sw: [
          "Weka mkataba wako, stakabadhi za mshahara, kumbukumbu za benki au M-Pesa, maombi ya likizo na barua zozote za nidhamu.",
          "Ikiwa unakabiliwa na hatua za nidhamu, hudhuria vikao, omba mashtaka kwa maandishi na ujibu kwa maandishi.",
          "Kwa mishahara isiyolipwa au kufukuzwa isivyo haki, tuma madai kwa maandishi, ripoti ofisi ya kazi, kisha wasilisha Mahakama ya Ajira na Mahusiano ya Kazi.",
        ],
      },
      help: {
        en: [
          "Ministry of Labour and Social Protection — labour officers and workplace inspection.",
          "Employment and Labour Relations Court — workplace dispute resolution.",
          "NSSF and Social Health Authority (SHA) — social security and health cover.",
        ],
        sw: [
          "Wizara ya Kazi na Ulinzi wa Jamii — maafisa wa kazi na ukaguzi wa mahali pa kazi.",
          "Mahakama ya Ajira na Mahusiano ya Kazi — utatuzi wa migogoro ya kazini.",
          "NSSF na Mamlaka ya Afya ya Jamii (SHA) — hifadhi ya jamii na bima ya afya.",
        ],
      },
    },
  },
  {
    id: "labour-relations-workplace",
    name: { en: "Labour Relations, Unions & Collective Disputes", sw: "Mahusiano ya Kazi, Vyama na Migogoro ya Pamoja" },
    description: {
      en: "Trade unions, collective bargaining, strikes, lockouts, recognition and conciliation of collective disputes.",
      sw: "Vyama vya wafanyakazi, majadiliano ya pamoja, migomo, kufungia kazi, kutambuliwa na usuluhishi wa migogoro ya pamoja.",
    },
    keywords: [
      "trade union", "union", "chama cha wafanyakazi", "chama", "strike", "mgomo",
      "lockout", "collective bargaining", "cba", "collective agreement", "picketing",
      "labour relations", "mahusiano ya kazi", "federation", "shop steward",
      "recognition agreement", "conciliation", "usuluhishi", "industrial action",
      "grievance", "check off", "agency fees", "workers representative",
    ],
    sourceIds: [
      "labour-relations-act-2007", "employment-labour-relations-court-act-2011",
      "employment-act-2007", "occupational-safety-health-act-2007", "constitution-ke-2010",
    ],
    guide: {
      overview: {
        en: "The Labour Relations Act, 2007 protects freedom of association and regulates trade unions, collective bargaining, recognition agreements and dispute resolution. Most collective disputes must go for conciliation before any strike or lockout.",
        sw: "Sheria ya Mahusiano ya Kazi ya 2007 inalinda uhuru wa kujumuika na kudhibiti vyama vya wafanyakazi, majadiliano ya pamoja, makubaliano ya kutambuliwa na utatuzi wa migogoro. Migogoro mingi ya pamoja lazima ipelekwe kwa usuluhishi kabla ya mgomo au kufungia kazi.",
      },
      rights: {
        en: [
          "Workers and employers have the right to form and join associations and to bargain collectively.",
          "A lawful strike requires a secret ballot, a seven-day notice and exhaustion of conciliation, except for disputes over recognition or essential services.",
          "Essential services (such as hospital, fire and water services) are subject to compulsory conciliation and cannot simply strike.",
        ],
        sw: [
          "Wafanyakazi na waajiri wana haki ya kuunda na kujiunga na vyama na kujadiliana kwa pamoja.",
          "Mgomo halali unahitaji kura ya siri, taarifa ya siku saba na kumaliza usuluhishi, isipokuwa migogoro ya kutambuliwa au huduma muhimu.",
          "Huduma muhimu (kama hospitali, zima moto na maji) ziko chini ya usuluhishi wa lazima na haziwezi kugoma tu.",
        ],
      },
      steps: {
        en: [
          "Read the recognition agreement or collective agreement and check the grievance procedure.",
          "Refer collective disputes to the Ministry of Labour conciliator; the Employment and Labour Relations Court can also arbitrate.",
          "Keep records of meetings, ballots and notices before taking any industrial action.",
        ],
        sw: [
          "Soma makubaliano ya kutambuliwa au makubaliano ya pamoja na angalia utaratibu wa malalamiko.",
          "Peleka migogoro ya pamoja kwa msuluhishi wa Wizara ya Kazi; Mahakama ya Ajira na Mahusiano ya Kazi pia inaweza kusuluhisha.",
          "Weka kumbukumbu za vikao, kura na taarifa kabla ya kuchukua hatua yoyote ya mgomo.",
        ],
      },
      help: {
        en: [
          "Ministry of Labour and Social Protection — conciliation and labour administration.",
          "Employment and Labour Relations Court — disputes over recognition, CBA and industrial action.",
          "Registrar of Trade Unions — union registration and compliance.",
        ],
        sw: [
          "Wizara ya Kazi na Ulinzi wa Jamii — usuluhishi na utawala wa kazi.",
          "Mahakama ya Ajira na Mahusiano ya Kazi — migogoro ya kutambuliwa, CBA na mgomo.",
          "Msajili wa Vyama vya Wafanyakazi — usajili na uzingatiaji wa vyama.",
        ],
      },
    },
  },
  {
    id: "family-law",
    name: { en: "Family Law: Marriage, Divorce & Matrimonial Property", sw: "Sheria ya Familia: Ndoa, Talaka na Mali ya Ndoa" },
    description: {
      en: "Marriage, divorce, maintenance, custody, matrimonial property and protection from domestic violence.",
      sw: "Ndoa, talaka, matunzo, malezi ya watoto, mali ya ndoa na ulinzi dhidi ya unyanyasaji wa nyumbani.",
    },
    keywords: [
      "marriage", "married", "divorce", "separation", "spouse", "husband", "wife",
      "matrimonial", "matrimonial property", "custody", "maintenance", "alimony",
      "child support", "cohabitation", "bride price", "dowry", "marriage certificate",
      "polygamy", "ndoa", "talaka", "kuachana", "mume", "mke", "mali ya ndoa",
      "malezi ya watoto", "matunzo ya watoto", "mahari", "chetii ya ndoa",
      "unyanyasaji wa nyumbani", "domestic violence", "gbv", "abuse", "paternity", "annulment",
    ],
    sourceIds: [
      "marriage-act-2014", "matrimonial-property-act-2013",
      "protection-domestic-violence-act-2015", "children-act-2022", "constitution-ke-2010",
    ],
    guide: {
      overview: {
        en: "The Marriage Act, 2014 recognises five systems of marriage (civil, Christian, customary, Islamic and Hindu). The Matrimonial Property Act, 2013 governs division of property on divorce, and the Children Act, 2022 protects children's welfare throughout.",
        sw: "Sheria ya Ndoa ya 2014 inatambua mifumo mitano ya ndoa (kisivili, ya Kikristo, ya kimila, ya Kiislamu na ya Kihindu). Sheria ya Mali ya Ndoa ya 2013 inatawala mgawanyo wa mali wakati wa talaka, na Sheria ya Watoto ya 2022 inalinda ustawi wa watoto kote.",
      },
      rights: {
        en: [
          "Spouses have equal rights at the dissolution of marriage; matrimonial property is generally shared according to contribution, whether monetary or non-monetary.",
          "Children have the right to parental care and maintenance from both parents, even if the parents are not married or are divorced.",
          "A person experiencing domestic violence can apply for a protection order or occupation order without paying a fee.",
        ],
        sw: [
          "Wanandoa wana haki sawa wakati wa kuvunjika kwa ndoa; mali ya ndoa hugawanywa kwa kawaida kulingana na mchango, wa kifedha au usio wa kifedha.",
          "Watoto wana haki ya malezi na matunzo kutoka kwa wazazi wote wawili, hata ikiwa wazazi hawajaowana au wametalakiana.",
          "Mtu anayekabiliwa na unyanyasaji wa nyumbani anaweza kuomba amri ya ulinzi au amri ya umiliki bila kulipa ada.",
        ],
      },
      steps: {
        en: [
          "Obtain and keep the marriage certificate, children's birth certificates and records of property and contributions.",
          "For divorce, consult an advocate on the correct court and grounds; a court may order maintenance and custody pending the case.",
          "For abuse or danger, seek medical attention, report to police and apply at the nearest magistrate's court for a protection order.",
        ],
        sw: [
          "Pata na uweke cheti cha ndoa, vyeti vya kuzaliwa vya watoto na kumbukumbu za mali na michango.",
          "Kwa talaka, shauriana na wakili kuhusu mahakama sahihi na sababu; mahakama inaweza kuamuru matunzo na malezi wakati kesi ikiendelea.",
          "Kwa unyanyasaji au hatari, pata matibabu, ripoti polisi na omba mahakama ya hakimu iliyo karibu amri ya ulinzi.",
        ],
      },
      help: {
        en: [
          "FIDA-Kenya — legal aid for women, children and indigent persons.",
          "Department of Children Services — child protection and maintenance support.",
          "Magistrates' courts — protection orders and family cases.",
        ],
        sw: [
          "FIDA-Kenya — msaada wa kisheria kwa wanawake, watoto na wasiojiweza.",
          "Idara ya Huduma za Watoto — ulinzi wa watoto na msaada wa matunzo.",
          "Mahakama za hakimu — amri za ulinzi na kesi za familia.",
        ],
      },
    },
  },
  {
    id: "children-rights",
    name: { en: "Children's Rights & Child Protection", sw: "Haki za Watoto na Ulinzi wa Mtoto" },
    description: {
      en: "The Children Act 2022: parental responsibility, maintenance, custody, adoption, child abuse and the best interests of the child.",
      sw: "Sheria ya Watoto ya 2022: uwajibikaji wa wazazi, matunzo, malezi, kuasili, unyanyasaji wa watoto na maslahi bora ya mtoto.",
    },
    keywords: [
      "child", "children", "minor", "custody", "maintenance", "child support",
      "adoption", "guardianship", "child labour", "child abuse", "child marriage",
      "best interests of the child", "mtoto", "watoto", "malezi", "kuasili",
      "matunzo ya mtoto", "haki za mtoto", "utumwa wa watoto", "ndoa ya utotoni",
      "childline", "orphan", "parental responsibility", "neglect", "child protection",
    ],
    sourceIds: [
      "children-act-2022", "constitution-ke-2010", "sexual-offences-act-2006",
      "counter-trafficking-act-2010", "victim-protection-act-2014",
    ],
    guide: {
      overview: {
        en: "The Children Act, 2022 consolidates the law on children's rights and welfare. Every decision concerning a child must treat the child's best interests as the primary consideration, and both parents share parental responsibility.",
        sw: "Sheria ya Watoto ya 2022 inaunganisha sheria kuhusu haki na ustawi wa watoto. Kila uamuzi kuhusu mtoto lazima uzingatie maslahi bora ya mtoto kama kigezo kikuu, na wazazi wote wawili wanashiriki uwajibikaji wa wazazi.",
      },
      rights: {
        en: [
          "Every child has the right to life, name and nationality, parental care, free basic education, health care and protection from abuse, neglect and harmful cultural practices.",
          "A child's views must be heard in matters affecting the child, according to age and maturity.",
          "Both parents are responsible for maintaining their child, including financial support, whether or not they are married.",
        ],
        sw: [
          "Kila mtoto ana haki ya maisha, jina na utaifa, malezi ya wazazi, elimu ya msingi bila malipo, huduma za afya na ulinzi dhidi ya unyanyasaji, kutelekezwa na mila hatari.",
          "Maoni ya mtoto lazima yasikilizwe katika mambo yanayomhusu, kulingana na umri na ukomavu wake.",
          "Wazazi wote wawili wana jukumu la kumtunza mtoto, ikiwemo msaada wa kifedha, iwe wameoana au la.",
        ],
      },
      steps: {
        en: [
          "Keep birth certificates, school records, medical records and evidence of expenses for the child.",
          "For maintenance, apply to the appropriate court or seek help from the Department of Children Services.",
          "Report child abuse, child labour or child trafficking immediately to the police, Childline 116 or a child protection officer.",
        ],
        sw: [
          "Weka vyeti vya kuzaliwa, kumbukumbu za shule, kumbukumbu za matibabu na ushahidi wa gharama za mtoto.",
          "Kwa matunzo, omba mahakamani panapofaa au tafuta msaada Idara ya Huduma za Watoto.",
          "Ripoti unyanyasaji wa mtoto, utumwa wa watoto au usafirishaji haramu wa watoto mara moja kwa polisi, Childline 116 au afisa wa ulinzi wa mtoto.",
        ],
      },
      help: {
        en: [
          "Childline Kenya — toll-free 116 for child abuse and protection.",
          "Department of Children Services — child protection officers in every sub-county.",
          "Magistrates' Children's Courts — custody, maintenance and adoption cases.",
        ],
        sw: [
          "Childline Kenya — namba ya bure 116 kwa unyanyasaji na ulinzi wa watoto.",
          "Idara ya Huduma za Watoto — maafisa wa ulinzi wa watoto katika kila kaunti ndogo.",
          "Mahakama za Watoto za Hakimu — kesi za malezi, matunzo na kuasili.",
        ],
      },
    },
  },
  {
    id: "women-gender-gbv",
    name: { en: "Women's Rights, Gender Equality & GBV", sw: "Haki za Wanawake, Usawa wa Kijinsia na Ukatili wa Kijinsia" },
    description: {
      en: "Gender equality, protection from domestic violence, sexual offences, FGM, sexual harassment and GBV services.",
      sw: "Usawa wa kijinsia, ulinzi dhidi ya unyanyasaji wa nyumbani, makosa ya kijinsia, ukeketaji, unyanyasaji wa kijinsia na huduma za ukali wa kijinsia.",
    },
    keywords: [
      "gender", "gender equality", "gbv", "gender based violence", "domestic violence",
      "violence", "abuse", "harassment", "sexual harassment", "rape", "defilement",
      "sexual offence", "fgm", "female genital mutilation", "ukeketaji", "unyanyasaji",
      "wanawake", "kike", "jinsia", "usawa wa kijinsia", "forced marriage",
      "ndoa ya kulazimishwa", "sexual assault", "ubakaji", "protection order",
      "amri ya ulinzi", "women", "girl", "msichana", "mwanamke", "teenage pregnancy",
    ],
    sourceIds: [
      "protection-domestic-violence-act-2015", "sexual-offences-act-2006",
      "fgm-prohibition-act-2011", "marriage-act-2014", "matrimonial-property-act-2013",
      "ngec-act-2011", "knchr-act-2011", "victim-protection-act-2014",
      "counter-trafficking-act-2010", "constitution-ke-2010",
    ],
    guide: {
      overview: {
        en: "Kenyan law prohibits discrimination on the grounds of sex, pregnancy, marital status and gender. The Protection Against Domestic Violence Act, 2015, the Sexual Offences Act, 2006 and the Prohibition of Female Genital Mutilation Act, 2011 create specific offences and protection orders.",
        sw: "Sheria ya Kenya inakataza ubaguzi kwa misingi ya jinsia, ujauzito, hali ya ndoa na jinsia. Sheria ya Ulinzi dhidi ya Unyanyasaji wa Nyumbani ya 2015, Sheria ya Makosa ya Kijinsia ya 2006 na Sheria ya Kukataza Ukeketaji wa Wanawake ya 2011 zinaunda makosa mahususi na amri za ulinzi.",
      },
      rights: {
        en: [
          "Everyone has the right to be free from physical, sexual, psychological, economic and emotional violence.",
          "A survivor can apply for a protection order, and courts can order the respondent to stay away, vacate a shared home or pay compensation.",
          "FGM, forced marriage, sexual harassment and trafficking are criminal offences reportable to the police at any time.",
        ],
        sw: [
          "Kila mtu ana haki ya kuwa huru kutokana na ukali wa kimwili, kijinsia, kisaikolojia, kiuchumi na kihisia.",
          "Mnusurika anaweza kuomba amri ya ulinzi, na mahakama zinaweza kuamuru mshtakiwa kukaa mbali, kuondoka kwenye nyumba ya pamoja au kulipa fidia.",
          "Ukeketaji, ndoa ya kulazimishwa, unyanyasaji wa kijinsia na usafirishaji haramu ni makosa ya jinai yanayoweza kuripotiwa polisi wakati wowote.",
        ],
      },
      steps: {
        en: [
          "If you are in immediate danger, call 999, 112 or 911, go to a safe place, or call the national GBV hotline 1195.",
          "Seek medical care within 72 hours where sexual violence is involved; a medical report and P3 form are important evidence.",
          "Report to police, keep the OB number, and apply for a protection order at a magistrate's court with help from FIDA or a paralegal.",
        ],
        sw: [
          "Ikiwa uko hatarini mara moja, piga 999, 112 au 911, nenda mahali pa usalama, au piga namba ya kitaifa ya GBV 1195.",
          "Tafuta matibabu ndani ya saa 72 ikiwa kuna ukali wa kijinsia; ripoti ya matibabu na fomu ya P3 ni ushahidi muhimu.",
          "Ripoti polisi, weka namba ya OB, na omba amri ya ulinzi mahakama ya hakimu kwa msaada wa FIDA au paralegal.",
        ],
      },
      help: {
        en: [
          "National GBV hotline 1195; Kenya Police emergency 999, 112 or 911.",
          "Gender Violence Recovery Centres (GVRC) in public hospitals — medical and psychosocial care.",
          "FIDA-Kenya and the National Gender and Equality Commission (NGEC) — legal and equality complaints.",
        ],
        sw: [
          "Namba ya kitaifa ya GBV 1195; dharura ya Polisi 999, 112 au 911.",
          "Vituo vya Kupona Ukali wa Kijinsia (GVRC) katika hospitali za umma — matibabu na huduma za kisaikolojia.",
          "FIDA-Kenya na Tume ya Kitaifa ya Jinsia na Usawa (NGEC) — malalamiko ya kisheria na usawa.",
        ],
      },
    },
  },
  {
    id: "disability-rights",
    name: { en: "Disability Rights & Inclusion", sw: "Haki za Walemavu na Ujumuishaji" },
    description: {
      en: "Rights of persons with disabilities: accessibility, non-discrimination, education, employment, health and enforcement under the 2025 Act.",
      sw: "Haki za watu wenye ulemavu: ufikivu, kutobaguliwa, elimu, ajira, afya na utekelezaji chini ya Sheria ya 2025.",
    },
    keywords: [
      "disability", "disabled", "person with disability", "wheelchair", "accessibility",
      "impairment", "blind", "deaf", "braille", "sign language", "inclusive education",
      "reasonable accommodation", "ulemavu", "mlemavu", "walemavu", "ufikivu",
      "kiziwi", "kipofu", "lugha ya ishara", "elimu jumuishi", "pwd", "special needs",
      "autism", "epilepsy", "albinism", "disability card",
    ],
    sourceIds: ["persons-disabilities-act-2025", "constitution-ke-2010", "basic-education-act-2013"],
    guide: {
      overview: {
        en: "The Persons with Disabilities Act, 2025 repealed and replaced the 2003 Act. It promotes equal opportunities, prohibits discrimination, and provides for accessibility, inclusive education, employment reservations and redress through the courts.",
        sw: "Sheria ya Watu Wenye Ulemavu ya 2025 ilifuta na kuchukua nafasi ya Sheria ya 2003. Inakuza fursa sawa, inakataza ubaguzi, na inatoa ufikivu, elimu jumuishi, nafasi za ajira na masuluhisho kupitia mahakama.",
      },
      rights: {
        en: [
          "Persons with disabilities have the right to dignity, equal treatment and reasonable accommodation at work, school, in transport and in public buildings.",
          "No one may be denied education, employment, health care or public services because of a disability.",
          "Where rights under the Act are contravened, a person may apply to the High Court for redress.",
        ],
        sw: [
          "Watu wenye ulemavu wana haki ya heshima, kutendewa sawa na marekebisho yanayofaa kazini, shuleni, usafirini na majengo ya umma.",
          "Hakuna mtu anayeweza kunyimwa elimu, ajira, huduma za afya au huduma za umma kwa sababu ya ulemavu.",
          "Haki za Sheria hii zikivunjwa, mtu anaweza kuwasilisha ombi Mahakama Kuu kwa masuluhisho.",
        ],
      },
      steps: {
        en: [
          "Document the barrier: keep letters, photos and names of the institution or employer involved.",
          "Raise a written complaint with the institution and ask for a written response within a set deadline.",
          "Seek help from the National Council for Persons with Disabilities or a disability rights organisation; an advocate can help you file in the High Court.",
        ],
        sw: [
          "Rekodi kizuizi: weka barua, picha na majina ya taasisi au mwajiri anayehusika.",
          "Wasilisha malalamiko kwa maandishi kwa taasisi na omba majibu ya maandishi ndani ya muda uliowekwa.",
          "Tafuta msaada Baraza la Kitaifa la Watu Wenye Ulemavu au shirika la haki za walemavu; wakili anaweza kukusaidia kuwasilisha Mahakama Kuu.",
        ],
      },
      help: {
        en: [
          "National Council for Persons with Disabilities — registration and complaints.",
          "Disability rights organisations and DPOs — advocacy and support.",
          "National Legal Aid Service (LAS) — free legal support for eligible persons with disabilities.",
        ],
        sw: [
          "Baraza la Kitaifa la Watu Wenye Ulemavu — usajili na malalamiko.",
          "Mashirika ya haki za walemavu na DPOs — utetezi na msaada.",
          "Huduma ya Kitaifa ya Msaada wa Kisheria (LAS) — msaada wa bure wa kisheria kwa walemavu wanaostahili.",
        ],
      },
    },
  },
  {
    id: "health-law",
    name: { en: "Health Law & Social Health Insurance", sw: "Sheria ya Afya na Bima ya Afya ya Jamii" },
    description: {
      en: "Right to health, SHIF/SHA registration and claims, patient rights, hospital complaints and health insurance disputes.",
      sw: "Haki ya afya, usajili na madai ya SHIF/SHA, haki za mgonjwa, malalamiko ya hospitali na migogoro ya bima ya afya.",
    },
    keywords: [
      "health", "healthcare", "hospital", "shif", "sha", "patient", "treatment",
      "medical", "clinic", "afya", "hospitali", "matibabu", "bima ya afya", "mgonjwa",
      "daktari", "social health insurance", "social health authority", "nhif",
      "health insurance", "medical negligence", "malpractice", "consent", "records",
    ],
    sourceIds: [
      "social-health-insurance-act-2023", "consumer-protection-act-2012",
      "work-injury-benefits-act-2007", "constitution-ke-2010",
    ],
    guide: {
      overview: {
        en: "The Social Health Insurance Act, 2023 establishes the Social Health Authority (SHA) and the Social Health Insurance Fund (SHIF), replacing NHIF. It sets out registration of households, contributions, empanelment of providers and claims. The Constitution guarantees every person the right to the highest attainable standard of health.",
        sw: "Sheria ya Bima ya Afya ya Jamii ya 2023 inaanzisha Mamlaka ya Afya ya Jamii (SHA) na Mfuko wa Bima ya Afya ya Jamii (SHIF), ikichukua nafasi ya NHIF. Inaeleza usajili wa kaya, michango, uidhinishaji wa watoa huduma na madai. Katiba inahakikishia kila mtu haki ya kiwango cha juu kabisa cha afya.",
      },
      rights: {
        en: [
          "Every person has the right to the highest attainable standard of health, including reproductive health care and emergency treatment.",
          "A patient has the right to information about their condition, to consent before treatment and to confidentiality of health records.",
          "Registered members are entitled to the benefits package, and disputes over registration, contributions or claims can be raised with SHA and the relevant appeal body.",
        ],
        sw: [
          "Kila mtu ana haki ya kiwango cha juu kabisa cha afya, ikiwemo huduma za afya ya uzazi na matibabu ya dharura.",
          "Mgonjwa ana haki ya kupata taarifa kuhusu hali yake, kutoa idhini kabla ya matibabu na usiri wa kumbukumbu za afya.",
          "Wanachama waliosajiliwa wana haki ya kifurushi cha manufaa, na migogoro ya usajili, michango au madai inaweza kuwasilishwa SHA na chombo husika cha rufaa.",
        ],
      },
      steps: {
        en: [
          "Register your household on the SHA portal, confirm dependants and keep proof of contributions.",
          "Before treatment, confirm whether the hospital is empanelled and what the scheme covers; keep receipts and discharge summaries.",
          "For a rejected claim or poor care, complain in writing to the facility, then to SHA, and seek advice on medical negligence claims.",
        ],
        sw: [
          "Sajili kaya yako kwenye mfumo wa SHA, thibitisha wategemezi na weka uthibitisho wa michango.",
          "Kabla ya matibabu, thibitisha kama hospitali imeidhinishwa na kile mpango unashughulikia; weka risiti na muhtasari wa kuruhusiwa.",
          "Dai likikataliwa au huduma ikiwa mbovu, lalamika kwa maandishi kwa kituo, kisha SHA, na tafuta ushauri kuhusu madai ya uzembe wa matibabu.",
        ],
      },
      help: {
        en: [
          "Social Health Authority (SHA) — registration, SHIF contributions and claims.",
          "Kenya Medical Practitioners and Dentists Council — complaints about health professionals.",
          "Ministry of Health and county health offices — public health services.",
        ],
        sw: [
          "Mamlaka ya Afya ya Jamii (SHA) — usajili, michango ya SHIF na madai.",
          "Baraza la Madaktari na Madaktari wa Meno la Kenya — malalamiko kuhusu wataalamu wa afya.",
          "Wizara ya Afya na ofisi za afya za kaunti — huduma za afya ya umma.",
        ],
      },
    },
  },
  {
    id: "education",
    name: { en: "Education Law & School Rights", sw: "Sheria ya Elimu na Haki za Shule" },
    description: {
      en: "Free compulsory basic education, school admission, fees, discipline, bullying, special needs education and learner rights.",
      sw: "Elimu ya msingi ya bure na ya lazima, uandikishaji shuleni, ada, nidhamu, uonevu, elimu kwa mahitaji maalum na haki za mwanafunzi.",
    },
    keywords: [
      "school", "education", "student", "pupil", "learner", "teacher", "admission",
      "fees", "bursary", "capitation", "expulsion", "kcpe", "kcse", "elimu", "shule",
      "mwanafunzi", "mwalimu", "ada", "masomo", "kujiunga", "kutimuliwa", "chuo",
      "university", "college", "bullying", "uonevu", "board of management", "bom",
      "school uniform", "suspension", "free education", "compulsory education",
    ],
    sourceIds: ["basic-education-act-2013", "children-act-2022", "persons-disabilities-act-2025", "constitution-ke-2010"],
    guide: {
      overview: {
        en: "The Basic Education Act, 2013 gives effect to the constitutional right to free and compulsory basic education and governs public and private schools, boards of management and discipline. The Children Act, 2022 and the Persons with Disabilities Act, 2025 reinforce every learner's right to education.",
        sw: "Sheria ya Elimu ya Msingi ya 2013 inatekeleza haki ya kikatiba ya elimu ya msingi ya bure na ya lazima na inatawala shule za umma na za kibinafsi, bodi za usimamizi na nidhamu. Sheria ya Watoto ya 2022 na Sheria ya Watu Wenye Ulemavu ya 2025 zinaimarisha haki ya elimu kwa kila mwanafunzi.",
      },
      rights: {
        en: [
          "Every child has the right to free and compulsory basic education; no child should be denied admission for lack of fees or documents.",
          "Learners with disabilities have the right to inclusive education and reasonable accommodation.",
          "Discipline must respect the child's dignity; corporal punishment and degrading treatment are prohibited.",
        ],
        sw: [
          "Kila mtoto ana haki ya elimu ya msingi ya bure na ya lazima; hakuna mtoto anayepaswa kunyimwa nafasi kwa kukosa ada au nyaraka.",
          "Wanafunzi wenye ulemavu wana haki ya elimu jumuishi na marekebisho yanayofaa.",
          "Nidhamu lazima iheshimu utu wa mtoto; adhabu ya viboko na kutendewa kwa udhalilishaji ni marufuku.",
        ],
      },
      steps: {
        en: [
          "Raise the issue in writing with the class teacher, head teacher or board of management and keep copies.",
          "Escalate to the Sub-County or County Director of Education if the school does not respond.",
          "For serious harm or exclusion, contact the Department of Children Services or consult an advocate about judicial review or other remedies.",
        ],
        sw: [
          "Wasilisha suala kwa maandishi kwa mwalimu wa darasa, mkuu wa shule au bodi ya usimamizi na weka nakala.",
          "Peleka kwa Mkurugenzi wa Elimu wa Kaunti Ndogo au Kaunti ikiwa shule haijajibu.",
          "Kwa madhara makubwa au kutengwa, wasiliana na Idara ya Huduma za Watoto au shauriana na wakili kuhusu mapitio ya mahakama au masuluhisho mengine.",
        ],
      },
      help: {
        en: [
          "Ministry of Education and County/Sub-County Education offices — school complaints and fee guidelines.",
          "Department of Children Services — child protection in schools.",
          "Kenya National Commission on Human Rights (KNCHR) — discrimination and rights complaints.",
        ],
        sw: [
          "Wizara ya Elimu na ofisi za Elimu za Kaunti/Kaunti Ndogo — malalamiko ya shule na miongozo ya ada.",
          "Idara ya Huduma za Watoto — ulinzi wa watoto shuleni.",
          "Tume ya Kitaifa ya Haki za Binadamu (KNCHR) — malalamiko ya ubaguzi na haki.",
        ],
      },
    },
  },
  {
    id: "immigration-citizenship",
    name: { en: "Immigration, Citizenship, Refugees & Asylum", sw: "Uhamiaji, Uraia, Wakimbizi na Hifadhi" },
    description: {
      en: "Kenyan citizenship, passports, visas, work and residence permits, entry and removal, refugee status and asylum.",
      sw: "Uraia wa Kenya, pasipoti, viza, vibali vya kazi na makazi, kuingia na kuondolewa, hali ya mkimbizi na hifadhi.",
    },
    keywords: [
      "immigration", "citizenship", "passport", "visa", "work permit", "residence permit",
      "permit", "foreigner", "alien", "deport", "deportation", "dual citizenship",
      "naturalisation", "naturalization", "refugee", "asylum", "uhamiaji", "uraia",
      "pasipoti", "viza", "kibali cha kazi", "kibali cha makazi", "mkimbizi",
      "wakimbizi", "hifadhi", "kufukuzwa nchini", "eac", "entry permit", "renewal",
      "citizenship certificate", "stateless", "migration",
    ],
    sourceIds: [
      "kenya-citizenship-immigration-act-2011", "refugees-act-2021",
      "constitution-ke-2010", "counter-trafficking-act-2010",
    ],
    guide: {
      overview: {
        en: "The Kenya Citizenship and Immigration Act, 2011 governs citizenship by birth, registration and naturalisation, and controls passports, entry, residence and work permits. The Refugees Act, 2021 provides for refugee status determination, asylum and the rights of refugees in Kenya.",
        sw: "Sheria ya Uraia na Uhamiaji ya Kenya ya 2011 inatawala uraia kwa kuzaliwa, usajili na uraia wa kupitishwa, na inadhibiti pasipoti, kuingia, makazi na vibali vya kazi. Sheria ya Wakimbizi ya 2021 inatoa utambuzi wa hali ya mkimbizi, hifadhi na haki za wakimbizi nchini Kenya.",
      },
      rights: {
        en: [
          "Citizenship may be acquired by birth, registration or naturalisation, and dual citizenship is permitted subject to the Act's conditions.",
          "Applications for permits, passes and citizenship must be decided fairly and within a reasonable time; refusals can be appealed or reviewed.",
          "Refugees and asylum seekers are protected from refoulement and are entitled to basic rights including documentation, work and education as provided by law.",
        ],
        sw: [
          "Uraia unaweza kupatikana kwa kuzaliwa, usajili au kupitishwa, na uraia wa nchi mbili unaruhusiwa kwa masharti ya Sheria.",
          "Maombi ya vibali, pasi na uraia lazima yaamuliwe kwa haki na ndani ya muda unaofaa; kukataa kunaweza kukata rufaa au kupitiwa.",
          "Wakimbizi na wanaotafuta hifadhi wanalindwa dhidi ya kurudishwa nchini na wana haki za msingi ikiwemo nyaraka, kazi na elimu kama sheria inavyoeleza.",
        ],
      },
      steps: {
        en: [
          "Check the specific permit or citizenship category and gather the required documents before applying through the official immigration portal.",
          "Keep certified copies of every application, receipt, reference number and correspondence.",
          "If refused, note the appeal deadline and seek advice from an immigration advocate; refugees should approach the refugee affairs authorities or UNHCR.",
        ],
        sw: [
          "Angalia aina mahususi ya kibali au uraia na kusanya nyaraka zinazohitajika kabla ya kuomba kupitia mfumo rasmi wa uhamiaji.",
          "Weka nakala zilizothibitishwa za kila maombi, risiti, namba ya kumbukumbu na mawasiliano.",
          "Maombi yakikataliwa, angalia muda wa rufaa na tafuta ushauri kwa wakili wa uhamiaji; wakimbizi wanapaswa kuelekea mamlaka za wakimbizi au UNHCR.",
        ],
      },
      help: {
        en: [
          "Directorate of Immigration Services — passports, permits and passes.",
          "Department of Refugee Services / UNHCR Kenya — refugee registration and asylum.",
          "National Legal Aid Service (LAS) — legal support for eligible migrants and refugees.",
        ],
        sw: [
          "Idara ya Huduma za Uhamiaji — pasipoti, vibali na pasi.",
          "Idara ya Huduma za Wakimbizi / UNHCR Kenya — usajili wa wakimbizi na hifadhi.",
          "Huduma ya Kitaifa ya Msaada wa Kisheria (LAS) — msaada wa kisheria kwa wahamiaji na wakimbizi wanaostahili.",
        ],
      },
    },
  },
  {
    id: "adr",
    name: { en: "Alternative Dispute Resolution & Arbitration", sw: "Utatuzi wa Migogoro Nje ya Mahakama na Usuluhishi" },
    description: {
      en: "Negotiation, mediation, conciliation, arbitration clauses, arbitral awards and enforcement outside the courts.",
      sw: "Majadiliano, upatanisho, usuluhishi, vifungu vya usuluhishi, hukumu za msuluhishi na utekelezaji nje ya mahakama.",
    },
    keywords: [
      "arbitration", "arbitrator", "arbitral", "mediation", "mediator", "conciliation",
      "adr", "alternative dispute resolution", "negotiation", "settlement", "tribunal",
      "usuluhishi", "upatanisho", "utatuzi wa migogoro", "suluhu", "msuluhishi",
      "arbitration clause", "award", "dispute resolution clause", "out of court",
      "nje ya mahakama", "amicable settlement",
    ],
    sourceIds: ["arbitration-act-1995", "civil-procedure-act", "constitution-ke-2010", "small-claims-court-act-2016"],
    guide: {
      overview: {
        en: "The Arbitration Act, 1995 governs domestic and international arbitration in Kenya, giving effect to the UNICITRAL Model Law. The Constitution encourages alternative dispute resolution, and courts routinely refer parties to mediation, conciliation or arbitration where agreed.",
        sw: "Sheria ya Usuluhishi ya 1995 inatawala usuluhishi wa ndani na wa kimataifa nchini Kenya, ikitekeleza Sheria ya Mfano ya UNCITRAL. Katiba inahimiza utatuzi wa migogoro kwa njia mbadala, na mahakama hupeleka wahusika kwa upatanisho, usuluhishi au majadiliano wanapokubaliana.",
      },
      rights: {
        en: [
          "Where an agreement provides for arbitration, a party can ask the court to stay proceedings and refer the dispute to arbitration.",
          "Parties are entitled to a fair hearing, an independent and impartial arbitrator and a reasoned award.",
          "An arbitral award can be set aside only on limited grounds, and it can be enforced as a decree of the court.",
        ],
        sw: [
          "Makubaliano yanapoelekeza kwenye usuluhishi, upande unaweza kuomba mahakama kusimamisha kesi na kupeleka mgogoro kwa msuluhishi.",
          "Wahusika wana haki ya kusikilizwa kwa haki, msuluhishi huru na asiye na upendeleo, na hukumu yenye sababu.",
          "Hukumu ya msuluhishi inaweza kufutwa kwa sababu chache tu, na inaweza kutekelezwa kama amri ya mahakama.",
        ],
      },
      steps: {
        en: [
          "Check the dispute-resolution clause in your contract: notice periods, seat, institution and number of arbitrators.",
          "Serve a written notice of dispute and agree on an arbitrator or institution before the limitation period expires.",
          "Keep documents and the award; for enforcement or setting aside, act within the statutory time limits through an advocate.",
        ],
        sw: [
          "Angalia kifungu cha utatuzi wa migogoro kwenye mkataba wako: muda wa taarifa, mahali, taasisi na idadi ya masuluhishi.",
          "Tuma taarifa ya mgogoro kwa maandishi na ukubaliane kuhusu msuluhishi au taasisi kabla ya kikomo cha muda kuisha.",
          "Weka nyaraka na hukumu; kwa utekelezaji au kufuta, chukua hatua ndani ya muda uliowekwa na sheria kupitia wakili.",
        ],
      },
      help: {
        en: [
          "Chartered Institute of Arbitrators (Kenya Branch) — arbitration and mediation services.",
          "Nairobi Centre for International Arbitration — institutional arbitration.",
          "Judiciary Court-Annexed Mediation — court-referred mediation.",
        ],
        sw: [
          "Chartered Institute of Arbitrators (Tawi la Kenya) — huduma za usuluhishi na upatanisho.",
          "Kituo cha Nairobi cha Usuluhishi wa Kimataifa — usuluhishi wa kitaasisi.",
          "Upatanisho wa Mahakama (Court-Annexed Mediation) — upatanisho unaoelekezwa na mahakama.",
        ],
      },
    },
  },
]
