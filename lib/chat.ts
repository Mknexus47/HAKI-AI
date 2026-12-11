// Scoped chat answer engine for HAKI AI.
//
// There is no remote AI backend in this project (no API route, no model
// dependency, no provider key), so answers are produced locally from fixed,
// reviewed templates. Every answer is computed fresh from the exact latest
// user question passed to getAnswer() — no conversation state, no cached or
// reused previous answers.
//
// Matching uses word boundaries (\b) so substrings inside ordinary words can
// never trigger a topic (e.g. "owe" inside "allowed", "rent" inside
// "different"/"parent", "will" as an auxiliary verb).
//
// Answers are available in English and Swahili; getAnswer(question, lang)
// returns the template in the selected language. Pattern matching runs on
// the raw question, so either language can trigger the right topic.

import type { Language } from "@/lib/i18n";

export interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  offerHelp?: boolean;
}

type Bilingual = Record<Language, string>;

const DISCLAIMER: Bilingual = {
  en: "HAKI AI provides general legal information only and does not provide legal advice.",
  sw: "HAKI AI hutoa taarifa za kisheria kwa ujumla tu na haitoi ushauri wa kisheria.",
};

// High-risk matters that must never receive a template answer.
// Patterns cover both English and Swahili terms.
const HIGH_RISK_PATTERNS: RegExp[] = [
  /\bcourt\b/i,
  /\bcriminal\b/i,
  /\bcharged?\b/i,
  /\btheft\b/i,
  /\bassault\b/i,
  /\brobber(?:y|ies)\b/i,
  /\bmurder\b/i,
  /\bviolence\b/i,
  /\bdomestic abuse\b/i,
  /\babus(?:e|ed)\b/i,
  /\bdivorce\b/i,
  /\bcustody\b/i,
  /\bland case\b/i,
  /\binheritance\b/i,
  /\barrest(?:ed|s)?\b/i,
  /\bbail\b/i,
  /\brape\b/i,
  /\bdefilement\b/i,
  /\bsexual assault\b/i,
  /\bkorti\b/i,
  /\btalaka\b/i,
  /\bwizi\b/i,
  /\burithi\b/i,
  /\bkukamatwa\b/i,
  /\bunyanyasaji\b/i,
  /\bubakaji\b/i,
  // Testamentary "will" only as a phrase — never the bare auxiliary verb.
  /\b(last will|my will|testament|probate|succession|letters of administration)\b/i,
];

const HIGH_RISK_ANSWER: Bilingual = {
  en:
    "This matter may require urgent professional legal assistance. Please contact a licensed advocate or a legal aid organisation listed in our directory. " +
    DISCLAIMER.en,
  sw:
    "Suu hili linaweza kuhitaji msaada wa kitaalamu wa haraka. Tafadhali wasiliana na advocate aliyeidhinishwa au shirika la msaada wa kisheria kilicho orodhani mwetu. " +
    DISCLAIMER.sw,
};

// Appended to a matched topic answer when the question is high-risk: the
// user still receives general information, but is clearly referred onward.
const ADVOCATE_REFERRAL: Bilingual = {
  en: "Because this is a high-risk legal matter, please also consult a licensed advocate of the High Court of Kenya or an organisation in our Legal Aid Directory for advice specific to your situation.",
  sw: "Kwa kuwa hili ni suala la kisheria lenye hatari kubwa, tafadhali wasiliana pia na Advocate wa Mahakama Kuu ya Kenya aliyeidhinishwa au shirika katika Orodha yetu ya Msaada wa Kisheria kwa ushauri unaohusu hali yako.",
};

interface TopicRule {
  id: string;
  patterns: RegExp[];
  answer: Bilingual;
}

const TOPICS: TopicRule[] = [
  {
    id: "tenant",
    patterns: [
      /\btenants?\b/i,
      /\blandlords?\b/i,
      /\bdeposits?\b/i,
      /\brent\b/i,
      /\bevict(?:ion|ed)?\b/i,
      /\btenancy\b/i,
      /\blease\b/i,
      /\bmpangaji\b/i,
      /\bmmiliki(?: wa nyumba)?\b/i,
      /\bupangaji\b/i,
      /\baman[ae]\b/i,
    ],
    answer: {
      en:
        "In Kenya, a tenant has the right to safe and habitable accommodation, peaceful enjoyment of the property, and protection from unlawful eviction. Your landlord must follow the tenancy agreement and due process before ending a tenancy, and must return your deposit less any agreed deductions. First, review your tenancy agreement. Second, raise the issue with your landlord in writing. Third, if unresolved, send a formal demand letter or contact the Rent Restriction Tribunal. " +
        DISCLAIMER.en,
      sw:
        "Kenya, mpangaji ana haki ya makazi salama na yanayofaa, matumizi amani ya mali, na kulindwa na kuondoshwa kinyume na sheria. Mwenye nyumba lazima afuate mkataba wa upangaji na mchakato wa haki kabla ya kumaliza upangaji, na kurudisha amana yako isipokuwa makubaliano yanayotajwa. Hatua ya kwanza: pitia mkataba wako wa upangaji. Ya pili: taja suala hilo kwa mmiliki wa nyumba kwa maandishi. Ya tatu: kama halijasuluhishwa, tuma barua rasmi ya madai au wasiliana na Tribunal ya Kuzuia Kupanda kwa Kodi. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "employment",
    patterns: [
      /\bemployment\b/i,
      /\bemploy(?:er|ee)s?\b/i,
      /\bboss\b/i,
      /\bjob\b/i,
      /\bdismiss(?:al|ed)?\b/i,
      /\bfired\b/i,
      /\bsalary\b/i,
      /\bwages?\b/i,
      /\bcontract of employment\b/i,
      /\bgrievance\b/i,
      /\bunfair termination\b/i,
      /\bajira\b/i,
      /\bmwajiri\b/i,
      /\bmfanyakazi\b/i,
      /\bmishahara\b/i,
      /\bfukuzwa\b/i,
    ],
    answer: {
      en:
        "Under the Employment Act, an employee is entitled to a fair reason and a fair procedure before dismissal, and to notice or pay in lieu of notice. Keep your contract, payslips, and any related messages. Raise a formal grievance in writing first; if unresolved, send a complaint letter to your employer and consider reporting to the Ministry of Labour. " +
        DISCLAIMER.en,
      sw:
        "Chini ya Sheria ya Ajira, mfanyakazi ana haki ya sababu ya haki na mchakato wa haki kabla ya kufukuzwa, na kujulishwa kabla au malipo badala ya kujulishwa. Hifadhi mkataba wako, mishahara, na ujumbe husika. Kwanza taja malalamiko yako rasmi kwa maandishi; kama hayajasuluhishwa, tuma barua ya malalamiko kwa mwajiri wako na fikiria kuripoti Wizara ya Kazi. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "consumer",
    patterns: [
      /\bconsumers?\b/i,
      /\bbought\b/i,
      /\bpurchased\b/i,
      /\brefund\b/i,
      /\bfaulty\b/i,
      /\bgoods\b/i,
      /\bshops?\b/i,
      /\bshopping\b/i,
      /\bseller\b/i,
      /\bwarranty\b/i,
      /\bmtumiaji\b/i,
      /\bmanunuzi\b/i,
      /\bbidhaa\b/i,
      /\bmarejesho\b/i,
      /\bmuuzaji\b/i,
    ],
    answer: {
      en:
        "Consumers in Kenya are entitled to goods and services that are safe, of acceptable quality, and as described. For faulty goods you may be entitled to repair, replacement, or refund. Keep your receipt, contact the seller in writing stating the remedy you want, and send a formal refund request letter if there is no response. " +
        DISCLAIMER.en,
      sw:
        "Wanunuzi Kenya wana haki kupata bidhaa na huduma salama, zenye ubora unaokubalika, na zinazotajwa. Kwa bidhaa zilizoharibika unaweza kupata marekebisho, badiliko, au marejesho. Hifadhi risiti yako, wasiliana na muuzaji kwa maandishi ukieleza ukombozi unaoitaka, na tuma barua rasmi ya kuomba marejesho kama hakujibiwa. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "debt",
    patterns: [
      /\bdemand letters?\b/i,
      /\bowed\b/i,
      /\bdebt\b/i,
      /\bowe[sd]?\b/i,
      /\bmoney\b/i,
      /\bloan\b/i,
      /\brepayment\b/i,
      /\bdebtor\b/i,
      /\bmadai\b/i,
      /\bdeni\b/i,
      /\bmkopo\b/i,
      /\binadaiwa\b/i,
    ],
    answer: {
      en:
        "A demand letter should clearly state the amount owed, the reason, the original due date, the action you require, and a deadline (commonly 7 days). Gather your agreement and payment records first, then send the demand letter and keep proof of delivery. If the deadline passes, consult a licensed advocate about next steps. " +
        DISCLAIMER.en,
      sw:
        "Barua ya madai inapaswa kueleza wazi kiasi kinachodaiwa, sababu, tarehe halisi ya malipo, kitendo unachotaka, na muda wa mwisho (kawaida ni siku 7). Kwanza kukusanya mkataba wako na rekodi za malipo, kisha tuma barua ya madai na uhifadhi uthibitisho wa kupeleka. Baada ya muda wa mwisho kupita, wasiliana na advocate aliyeidhinishwa kuhusu hatua zinazofuata. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "business",
    patterns: [
      /\bagreements?\b/i,
      /\bcontracts?\b/i,
      /\bbusiness(?:es)?\b/i,
      /\bservices?\b/i,
      /\bscope of work\b/i,
      /\bpartnership\b/i,
      /\bmkataba\b/i,
      /\bbiashara\b/i,
      /\bhuduma\b/i,
    ],
    answer: {
      en:
        "A simple business service agreement should include both parties, the scope of work, price, payment schedule, timeline, and a dispute resolution clause. Both parties should review and sign, and each keep a copy. " +
        DISCLAIMER.en,
      sw:
        "Mkataba rahisi wa huduma za biashara unapaswa kujumuisha pande zote mbili, kazi ya kufanywa, bei, ratiba ya malipo, muda, na kifungu cha kutatua migogoro. Pande zote zinapaswa kusoma na kusaini, na kila mmoja ahifadhi nakala. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "complaint",
    patterns: [
      /\bcomplaints?\b/i,
      /\bcomplain\b/i,
      /\bombudsman\b/i,
      /\blalamiko\b/i,
      /\bmalalamiko\b/i,
      /\bkilalamu\b/i,
    ],
    answer: {
      en:
        "A clear complaint letter should state the facts with dates and any reference numbers, identify the parties, specify the remedy you want, and set a reasonable deadline. Keep a copy of the letter and proof of delivery, and escalate to the relevant regulator or ombudsman if there is no response. " +
        DISCLAIMER.en,
      sw:
        "Barua ya malalamiko yenye uwazi inapaswa kueleza ukweli na tarehe na namba za kumbukumbu, kutambua pande, kueleza ukombozi unaouomba, na kuweka muda unaofaa. Hifadhi nakala ya barua na uthibitisho wa kupeleka, na panda ngazi kwa mamlaka husika kama hakujibiwa. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "family",
    patterns: [
      /\bmarriage\b/i,
      /\bmarried\b/i,
      /\bspouse\b/i,
      /\bhusband\b/i,
      /\bwife\b/i,
      /\bdivorce\b/i,
      /\bmatrimonial\b/i,
      /\bndoa\b/i,
      /\btalaka\b/i,
      /\bkuachana\b/i,
    ],
    answer: {
      en:
        "Marriages in Kenya may be registered under the Marriage Act, 2014, and matrimonial property is governed by the Matrimonial Property Act, 2013. Keep your marriage certificate and records of contributions to property; divorce, maintenance, and division of property depend on the type of marriage. Because family matters are fact-specific, consult a licensed advocate. " +
        DISCLAIMER.en,
      sw:
        "Ndoa nchini Kenya zinaweza kusajiliwa chini ya Sheria ya Ndoa, 2014, na mali ya ndoa inaongozwa na Sheria ya Mali ya Ndoa, 2013. Hifadhi cheti cha ndoa na rekodi za mchango wako katika mali; talaka, matunzo, na mgawanyo wa mali hutegemea aina ya ndoa. Kwa kuwa masuala ya familia yanategemea mazingira, wasiliana na advocate aliyeidhinishwa. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "children",
    patterns: [
      /\bchild\b/i,
      /\bchildren\b/i,
      /\bson\b/i,
      /\bdaughter\b/i,
      /\bcustody\b/i,
      /\bmaintenance\b/i,
      /\bparental\b/i,
      /\badopt(?:ion|ed)?\b/i,
      /\bguardianship\b/i,
      /\bwatoto\b/i,
      /\bmtoto\b/i,
      /\bmalezi\b/i,
    ],
    answer: {
      en:
        "The Children Act, 2022 protects the best interests of the child and covers parental responsibility, maintenance, custody, guardianship, and adoption. Decisions should be made in the child's best interests, and the court can order maintenance or custody arrangements. Keep birth documents and evidence of expenses; consult an advocate or a children's officer. " +
        DISCLAIMER.en,
      sw:
        "Sheria ya Watoto, 2022 inalinda maslahi bora ya mtoto na inashughulikia wajibu wa wazazi, matunzo, ulezi, ulezi wa kisheria, na kuasili. Maamuzi yanapaswa kuzingatia maslahi bora ya mtoto, na mahakama inaweza kuamuru matunzo au mipango ya ulezi. Hifadhi hati za kuzaliwa na uthibitisho wa matumizi; wasiliana na advocate au afisa wa watoto. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "inheritance",
    patterns: [
      /\binheritance\b/i,
      /\bsuccession\b/i,
      /\bdeath\b/i,
      /\bdied\b/i,
      /\bdeceased\b/i,
      /\bprobate\b/i,
      /\bexecutor\b/i,
      /\bdependant\b/i,
      /\bintestate\b/i,
      /\bletters of administration\b/i,
      /\b(last will|my will|testament)\b/i,
      /\bmirathi\b/i,
      /\bwosia\b/i,
      /\burithi\b/i,
    ],
    answer: {
      en:
        "The Law of Succession Act governs wills, intestacy, grants of representation, and dependants' claims. A valid will must meet the statutory formalities, and where there is no will the estate is distributed under the Act. Keep the death certificate, will (if any), and asset records; consult an advocate before filing in court. " +
        DISCLAIMER.en,
      sw:
        "Sheria ya Mirathi inaongoza wosia, mirathi bila wosia, hati za uwakilishi, na madai ya wategemezi. Wosia halali lazima utimie taratibu za kisheria, na kama hakuna wosia mali inagawanywa chini ya sheria. Hifadhi cheti cha kifo, wosia (kama upo), na rekodi za mali; wasiliana na advocate kabla ya kufungua kesi mahakamani. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "land",
    patterns: [
      /\bland\b/i,
      /\bplot\b/i,
      /\btitle deed\b/i,
      /\bregistry\b/i,
      /\bcaveat\b/i,
      /\bconveyance\b/i,
      /\bardhi\b/i,
      /\bkiwanja\b/i,
      /\bshamba\b/i,
    ],
    answer: {
      en:
        "Land in Kenya is governed by the Land Act, 2012 and the Land Registration Act, 2012, which cover allocation, leases, charges, registration, and rectification of titles. Before paying for land, conduct an official search and confirm the title and any encumbrances. Keep the search, sale agreement, and payment records; consult an advocate for transfers or disputes. " +
        DISCLAIMER.en,
      sw:
        "Ardhi nchini Kenya inaongozwa na Sheria ya Ardhi, 2012 na Sheria ya Usajili wa Ardhi, 2012, zinazoshughulikia ugawaji, ukodishaji, rehani, usajili, na marekebisho ya hati. Kabla ya kulipa kwa ardhi, fanya utafutaji rasmi na uthibitishe hati na vikwazo vyovyote. Hifadhi utafutaji, mkataba wa mauzo, na rekodi za malipo; wasiliana na advocate kwa uhamisho au migogoro. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "criminal-rights",
    patterns: [
      /\barrest(?:ed|s)?\b/i,
      /\bbail\b/i,
      /\bpolice\b/i,
      /\baccused\b/i,
      /\bcharge sheet\b/i,
      /\bremand\b/i,
      /\bkukamatwa\b/i,
      /\bpolisi\b/i,
    ],
    answer: {
      en:
        "The Constitution guarantees arrested persons the right to be informed promptly of the reason, to remain silent, to communicate with an advocate, and to be brought before a court within 24 hours. Bail is governed by the Bail and Bond Policy and the Criminal Procedure Code. Do not sign statements you do not understand; contact an advocate immediately and keep any charge sheet or occurrence book details. " +
        DISCLAIMER.en,
      sw:
        "Katiba inahakikisha mtu aliyekamatwa anafahamishwa haraka sababu, ana haki ya kunyamaza, kuwasiliana na advocate, na kupelekwa mahakamani ndani ya saa 24. Dhamana inaongozwa na sera ya dhamana na kanuni za mchakato wa jinai. Usisaini taarifa bila kuzielewa; wasiliana na advocate mara moja na hifadhi hati ya mashtaka au taarifa za polisi. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "traffic",
    patterns: [
      /\btraffic\b/i,
      /\bvehicle\b/i,
      /\bcar\b/i,
      /\bdriver\b/i,
      /\bdriving licence\b/i,
      /\baccident\b/i,
      /\bpsv\b/i,
      /\bmatatu\b/i,
      /\bgari\b/i,
      /\bajali\b/i,
      /\bleseni\b/i,
    ],
    answer: {
      en:
        "The Traffic Act regulates driving licences, third-party insurance, vehicle inspection, and duties after an accident. After a road accident, stop, give assistance where safe, and report to the nearest police station; keep the insurance details and any police abstract. For charges or insurance disputes, consult an advocate. " +
        DISCLAIMER.en,
      sw:
        "Sheria ya Usafiri wa Barabara inaongoza leseni za udereva, bima ya mtu wa tatu, ukaguzi wa magari, na wajibu baada ya ajali. Baada ya ajali ya barabara, simama, toa msaada pale salama, na ripoti kituo cha polisi kilicho karibu; hifadhi taarifa za bima na muhtasari wa polisi. Kwa mashtaka au migogoro ya bima, wasiliana na advocate. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "work-injury",
    patterns: [
      /\binjury\b/i,
      /\binjured\b/i,
      /\bfell at work\b/i,
      /\bwork accident\b/i,
      /\bworkplace\b/i,
      /\bsafety\b/i,
      /\boccupational\b/i,
      /\bcompensation\b/i,
      /\bjeraha\b/i,
      /\bfidia\b/i,
    ],
    answer: {
      en:
        "The Work Injury Benefits Act, 2007 provides compensation for employees injured at work or who contract occupational diseases, and the Occupational Safety and Health Act, 2007 requires safe workplaces. Report the injury to your employer immediately, seek medical treatment, and keep records and witnesses. Claims are time-sensitive; consult an advocate or the Directorate of Occupational Safety and Health Services. " +
        DISCLAIMER.en,
      sw:
        "Sheria ya Fidia ya Jeraha la Kazini, 2007 inatoa fidia kwa wafanyakazi waliojeruhiwa kazini au waliopata magonjwa ya kazi, na Sheria ya Usalama na Afya Mahali pa Kazi, 2007 inahitaji maeneo salama ya kazi. Ripoti jeraha kwa mwajiri wako mara moja, tafuta matibabu, na hifadhi rekodi na mashahidi. Madai yana muda maalum; wasiliana na advocate au Idara ya Usalama na Afya Kazini. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "data-protection",
    patterns: [
      /\bpersonal data\b/i,
      /\bdata protection\b/i,
      /\bprivacy\b/i,
      /\bdata\b/i,
      /\bdata breach\b/i,
      /\bfaragha\b/i,
      /\buvujaji\b/i,
    ],
    answer: {
      en:
        "The Data Protection Act, 2019 sets principles for processing personal data and gives rights of access, correction, deletion, and objection. Organisations must have a lawful basis, safeguard data, and notify breaches. If your data was misused, complain to the Office of the Data Protection Commissioner; keep screenshots, emails, and any request you made. " +
        DISCLAIMER.en,
      sw:
        "Sheria ya Ulinzi wa Data, 2019 inaweka kanuni za kuchakata data binafsi na inatoa haki za kufikia, kusahihisha, kufuta, na kupinga. Mashirika lazima yawe na msingi halali, yalinde data, na yajulishe uvujaji. Kama data yako ilitumika vibaya, lalamika kwa Ofisi ya Kamishna wa Ulinzi wa Data; hifadhi picha za skrini, barua pepe, na maombi uliyofanya. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "cybercrime",
    patterns: [
      /\bcyber(?:crime|bullying|stalking)?\b/i,
      /\bhack(?:ed|ing)?\b/i,
      /\bonline fraud\b/i,
      /\bidentity theft\b/i,
      /\butapeli\b/i,
      /\budanganyifu\b/i,
    ],
    answer: {
      en:
        "The Computer Misuse and Cybercrimes Act, 2018 creates offences for unauthorised access, interference, computer fraud, identity theft, cyber harassment, and child exploitation online. Preserve evidence such as messages, transaction records, and account logs, and report to the police or the DCI cybercrime unit. Do not confront the suspect; consult an advocate about recovery and complaints. " +
        DISCLAIMER.en,
      sw:
        "Sheria ya Matumizi Mabaya ya Kompyuta na Uhalifu wa Mtandao, 2018 inaunda makosa ya kuingia bila idhini, kuingilia, udanganyifu wa kompyuta, kuiba utambulisho, unyanyasaji wa mtandao, na unyonyaji wa watoto mtandaoni. Hifadhi uthibitisho kama ujumbe, rekodi za miamala, na kumbukumbu za akaunti, na ripoti kwa polisi au kitengo cha uhalifu wa mtandao cha DCI. Usikabiliane na mtuhumiwa; wasiliana na advocate kuhusu urejeshaji na malalamiko. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "administrative-justice",
    patterns: [
      /\badministrative action\b/i,
      /\bmaladministration\b/i,
      /\bpublic office\b/i,
      /\bjudicial review\b/i,
      /\bpublic body\b/i,
    ],
    answer: {
      en:
        "The Fair Administrative Action Act, 2015 requires public bodies to act lawfully, reasonably, and fairly, and to give written reasons where required. You can seek internal review, complain to the Commission on Administrative Justice, or apply for judicial review in the High Court. Keep the decision letter and all correspondence; consult an advocate about time limits. " +
        DISCLAIMER.en,
      sw:
        "Sheria ya Hatua za Kiutawala za Haki, 2015 inahitaji taasisi za umma kutenda kwa sheria, busara, na haki, na kutoa sababu za maandishi inapohitajika. Unaweza kuomba mapitio ya ndani, kulalamika kwa Tume ya Haki za Kiutawala, au kuomba mapitio ya mahakama katika Mahakama Kuu. Hifadhi barua ya uamuzi na mawasiliano yote; wasiliana na advocate kuhusu muda wa mwisho. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "disability",
    patterns: [
      /\bdisabilit(?:y|ies)\b/i,
      /\bdisabled\b/i,
      /\bwheelchair\b/i,
      /\baccessibility\b/i,
      /\bimpairment\b/i,
      /\bulemavu\b/i,
      /\bmlemavu\b/i,
      /\bwalemavu\b/i,
      /\bufikivu\b/i,
    ],
    answer: {
      en:
        "The Persons with Disabilities Act, 2025 promotes equal treatment, reasonable accommodation, accessibility, and inclusive education for persons with disabilities. A person whose rights are contravened may seek redress in the High Court. Keep records of the discrimination or barrier; consult an advocate or a disability rights organisation. " +
        DISCLAIMER.en,
      sw:
        "Sheria ya Watu Wenye Ulemavu, 2025 inakuza usawa, marekebisho yanayofaa, ufikivu, na elimu jumuishi kwa watu wenye ulemavu. Mtu ambaye haki zake zimekiukwa anaweza kutafuta haki katika Mahakama Kuu. Hifadhi rekodi za ubaguzi au kikwazo; wasiliana na advocate au shirika la haki za walemavu. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "health-insurance",
    patterns: [
      /\bhealth insurance\b/i,
      /\bsocial health\b/i,
      /\bnhif\b/i,
      /\bshif\b/i,
      /\bbima ya afya\b/i,
    ],
    answer: {
      en:
        "The Social Health Insurance Act, 2023 establishes the Social Health Authority and a contributory health scheme. Contributions and benefits depend on your household category, so confirm the current rates and registration requirements with the Authority. Keep your registration and contribution records; for disputes, contact the Authority and consider legal advice. " +
        DISCLAIMER.en,
      sw:
        "Sheria ya Bima ya Afya kwa Jamii, 2023 inaanzisha Mamlaka ya Afya kwa Jamii na mpango wa bima ya afya kwa michango. Michango na manufaa hutegemea aina ya kaya yako, hivyo thibitisha viwango vya sasa na mahitaji ya usajili na Mamlaka. Hifadhi rekodi za usajili na michango; kwa migogoro, wasiliana na Mamlaka na fikiria ushauri wa kisheria. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "small-claims",
    patterns: [
      /\bsmall claims?\b/i,
      /\bmadai madogo\b/i,
    ],
    answer: {
      en:
        "The Small Claims Court Act, 2016 provides a simplified, low-cost procedure for claims within the statutory pecuniary limit. You can file a claim yourself, but you must identify the correct court and provide evidence of the debt or dispute. Confirm the current limit and filing fees with the court; consult an advocate if the claim is complex. " +
        DISCLAIMER.en,
      sw:
        "Sheria ya Mahakama ya Madai Madogo, 2016 inatoa mchakato rahisi na wa gharama nafuu kwa madai yaliyo ndani ya kiwango cha kisheria. Unaweza kufungua madai mwenyewe, lakini lazima utambue mahakama sahihi na kutoa uthibitisho wa deni au mgogoro. Thibitisha kiwango cha sasa na ada za kufungua na mahakama; wasiliana na advocate kama madai ni magumu. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "legal-aid",
    patterns: [
      /\blegal aid\b/i,
      /\bfree lawyer\b/i,
      /\bpro bono\b/i,
      /\bmsaada wa kisheria\b/i,
      /\bwakili wa bure\b/i,
    ],
    answer: {
      en:
        "The Legal Aid Act, 2016 provides legal aid, advice, and representation for eligible persons through the National Legal Aid Service. Eligibility depends on means and the nature of the case, and applications require supporting documents. Visit the nearest legal aid office or use our Legal Aid Directory; keep your identification and case documents. " +
        DISCLAIMER.en,
      sw:
        "Sheria ya Msaada wa Kisheria, 2016 inatoa msaada wa kisheria, ushauri, na uwakilishi kwa watu wanaostahili kupitia Huduma ya Kitaifa ya Msaada wa Kisheria. Ustahiki hutegemea uwezo wa kifedha na aina ya kesi, na maombi yanahitaji hati za uthibitisho. Tembelea ofisi ya msaada wa kisheria iliyo karibu au tumia Orodha yetu ya Msaada wa Kisheria; hifadhi kitambulisho na hati za kesi. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "labour-relations",
    patterns: [
      /\btrade union\b/i,
      /\blabour relations\b/i,
      /\bcollective bargaining\b/i,
      /\blockout\b/i,
      /\bstrike\b/i,
      /\bunion\b/i,
      /\bmgomo\b/i,
      /\bchama\b/i,
      /\bmahusiano ya kazi\b/i,
    ],
    answer: {
      en:
        "The Labour Relations Act, 2007 protects freedom of association, recognition of trade unions, collective bargaining, and lawful strikes, and provides for dispute resolution. Follow the Act's notice and conciliation steps before any industrial action. Keep your employment contract, union documents, and correspondence; consult an advocate or a union representative. " +
        DISCLAIMER.en,
      sw:
        "Sheria ya Mahusiano ya Kazi, 2007 inalinda uhuru wa kujumuika, kutambuliwa kwa vyama vya wafanyakazi, majadiliano ya pamoja, na migomo halali, na inatoa mchakato wa kutatua migogoro. Fuata hatua za taarifa na maridhiano chini ya sheria kabla ya hatua yoyote ya mgomo. Hifadhi mkataba wa ajira, hati za chama, na mawasiliano; wasiliana na advocate au mwakilishi wa chama. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "company",
    patterns: [
      /\bcompan(?:y|ies)\b/i,
      /\bincorporat(?:e|ed|ion)\b/i,
      /\bshareholder\b/i,
      /\bdirector\b/i,
      /\bkampuni\b/i,
      /\bhisa\b/i,
      /\bushirikiano\b/i,
    ],
    answer: {
      en:
        "The Companies Act, 2015 governs incorporation, separate legal personality, shares, directors' duties, annual returns, and insolvency. A company is a separate legal person, so directors and shareholders have defined roles and liabilities. Keep the certificate of incorporation, constitution, and board records; consult an advocate or the Business Registration Service. " +
        DISCLAIMER.en,
      sw:
        "Sheria ya Makampuni, 2015 inaongoza usajili, utu wa kisheria tofauti, hisa, wajibu wa wakurugenzi, ripoti za mwaka, na kufilisika. Kampuni ni mtu wa kisheria tofauti, hivyo wakurugenzi na wanahisa wana majukumu na dhima maalum. Hifadhi cheti cha usajili, katiba, na rekodi za bodi; wasiliana na advocate au Huduma ya Usajili wa Biashara. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "sale-of-goods",
    patterns: [
      /\bsale of goods\b/i,
      /\bunpaid vendor\b/i,
      /\bpurchaser\b/i,
      /\bvendor\b/i,
      /\bdelivery of goods\b/i,
    ],
    answer: {
      en:
        "The Sale of Goods Act implies terms about title, description, quality, and delivery, and gives an unpaid vendor rights such as a lien and stoppage in transit. Check the contract and delivery documents, and give written notice of any defect within a reasonable time. Keep the invoice, delivery note, and correspondence; consult an advocate for claims. " +
        DISCLAIMER.en,
      sw:
        "Sheria ya Mauzo ya Bidhaa inaweka masharti kuhusu umiliki, maelezo, ubora, na uwasilishaji, na inampa muuzaji asiyelipwa haki kama rehani na kusimamisha usafirishaji. Angalia mkataba na hati za uwasilishaji, na toa taarifa ya maandishi kuhusu kasoro ndani ya muda unaofaa. Hifadhi ankara, hati ya uwasilishaji, na mawasiliano; wasiliana na advocate kwa madai. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "domestic-violence",
    patterns: [
      /\bdomestic violence\b/i,
      /\bdomestic abuse\b/i,
      /\bbeaten\b/i,
      /\bthreatens?\b/i,
      /\bunyanyasaji\b/i,
      /\bpdva\b/i,
    ],
    answer: {
      en:
        "The Protection Against Domestic Violence Act, 2015 provides protection orders and duties for the police in domestic violence cases. If you are in danger, contact the police or a shelter immediately and seek medical attention; keep any medical report and evidence. You can apply for a protection order through the court, and legal aid is available. " +
        DISCLAIMER.en,
      sw:
        "Sheria ya Kinga dhidi ya Unyanyasaji wa Nyumbani, 2015 inatoa amri za ulinzi na wajibu kwa polisi katika kesi za unyanyasaji wa nyumbani. Kama uko hatarini, wasiliana na polisi au kituo cha usalama mara moja na tafuta matibabu; hifadhi ripoti ya matibabu na uthibitisho. Unaweza kuomba amri ya ulinzi mahakamani, na msaada wa kisheria unapatikana. " +
        DISCLAIMER.sw,
    },
  },
  {
    id: "sexual-offences",
    patterns: [
      /\brape\b/i,
      /\bdefilement\b/i,
      /\bsexual assault\b/i,
      /\bsexual harassment\b/i,
      /\bsexual offence\b/i,
      /\bubakaji\b/i,
    ],
    answer: {
      en:
        "The Sexual Offences Act, 2006 defines rape, defilement, sexual harassment, and related offences, and provides for reporting and victim protection. If you or someone else is at immediate risk, contact the police or emergency services and seek medical care, including post-exposure prophylaxis where relevant. Preserve evidence and contact a qualified advocate or a support organisation. " +
        DISCLAIMER.en,
      sw:
        "Sheria ya Makosa ya Kijinsia, 2006 inafafanua ubakaji, unyanyasaji wa kijinsia, na makosa mengine, na inatoa mchakato wa kuripoti na ulinzi wa waathirika. Kama wewe au mtu mwingine yuko hatarini mara moja, wasiliana na polisi au huduma za dharura na tafuta matibabu, ikiwa ni pamoja na dawa za kuzuia maambukizi inapofaa. Hifadhi uthibitisho na wasiliana na advocate aliyehitimu au shirika la msaada. " +
        DISCLAIMER.sw,
    },
  },
];

const SCOPE_ANSWER: Bilingual = {
  en:
    "That question falls outside the areas HAKI AI covers. HAKI AI provides general information on Kenyan law in these areas: tenant rights, employment, consumer protection, debt recovery, business agreements and complaint letters, family and marriage, children, inheritance and succession, land, criminal procedure and rights, traffic, work injury and occupational safety, data protection and cybercrime, administrative justice, disability rights, health insurance, small claims, legal aid, and labour relations. " +
    "It does not cover immigration, representation in court, or any other legal matter. " +
    "For this issue, please consult a licensed advocate of the High Court of Kenya or an organisation in our Legal Aid Directory. " +
    DISCLAIMER.en,
  sw:
    "Swali hili linatoka nje ya maeneo yanayofunikwa na HAKI AI. HAKI AI hutoa taarifa za jumla kuhusu sheria za Kenya katika maeneo haya: haki za wapangaji, ajira, ulinzi wa mtumiaji, ukusanyaji wa madai, mikataba ya biashara na barua za malalamiko, familia na ndoa, watoto, mirathi, ardhi, mchakato na haki za jinai, usafiri wa barabara, jeraha la kazini na usalama mahali pa kazi, ulinzi wa data na uhalifu wa mtandao, haki za kiutawala, haki za watu wenye ulemavu, bima ya afya, madai madogo, msaada wa kisheria, na mahusiano ya kazi. " +
    "Haifuniki uhamiaji, uwakilishi mahakamani, au suala lingine lolote la kisheria. " +
    "Kwa suala hili, tafadhali wasiliana na Advocate wa Mahakama Kuu ya Kenya aliyeidhinishwa au shirika katika Orodha yetu ya Msaada wa Kisheria. " +
    DISCLAIMER.sw,
};

// Friendly greetings / small talk that should never receive the
// "out of scope" answer. Word boundaries (\b) and ^ anchors are used so
// substrings inside ordinary words can never trigger (e.g. "hi" inside
// "this", "hey" inside "they", "yo" inside "your").
const GREETING_PATTERNS: RegExp[] = [
  /^(hi+|hello+|hey+|hii+|yo|sup|howdy|greetings|good\s?(morning|afternoon|evening|day))\b/i,
  /^(habari|hujambo|jambo|mambo|vipi|niaje|sasa|shikamoo|karibu|hallo|asante)\b/i,
  /\bhow are you\b/i,
  /\bwho are you\b/i,
  /\bwhat can you (do|help)(\s+with)?\b/i,
  /\bwhat do you do\b/i,
  /\bthank(s| you)\b/i,
  /\basante\b/i,
  /^(bye|goodbye|goodnight|later|ciao)\b/i,
  /^(help|help me|please help)\b/i,
];

const GREETING_ANSWER: Bilingual = {
  en:
    "Hello! I'm HAKI AI, your legal information assistant for Kenya. " +
    "I can share general information on tenant rights, employment, consumer protection, debt recovery, business agreements, complaint letters, family, children, inheritance, land, criminal rights, traffic, work injury, data protection, cybercrime, administrative justice, disability rights, health insurance, small claims, legal aid, and labour relations. " +
    'Ask me a question in plain language — for example: "What are my rights as a tenant?" ' +
    DISCLAIMER.en,
  sw:
    "Habari! Mimi ni HAKI AI, msaidizi wako wa taarifa za kisheria kwa Kenya. " +
    "Ninaweza kutoa taarifa za jumla kuhusu haki za wapangaji, ajira, ulinzi wa mtumiaji, ukusanyaji wa madai, mikataba ya biashara, barua za malalamiko, familia, watoto, mirathi, ardhi, haki za jinai, usafiri wa barabara, jeraha la kazini, ulinzi wa data, uhalifu wa mtandao, haki za kiutawala, haki za watu wenye ulemavu, bima ya afya, madai madogo, msaada wa kisheria, na mahusiano ya kazi. " +
    'Uliza swali lako kwa lugha rahisi — mfano: "Ni haki gani nina kama mpangaji?" ' +
    DISCLAIMER.sw,
};

/**
 * True when the question matches a high-risk pattern. High-risk questions
 * never reach the LLM — the server returns the fixed referral template.
 */
export function isHighRiskQuestion(question: string): boolean {
  return HIGH_RISK_PATTERNS.some((pattern) => pattern.test(question.trim()));
}

/** True when the question matches at least one in-scope topic. */
export function hasTopicMatch(question: string): boolean {
  const text = question.trim();
  return TOPICS.some((topic) =>
    topic.patterns.some((pattern) => pattern.test(text))
  );
}

/** True for greetings/small talk — always answered with a fixed template. */
export function isGreetingText(question: string): boolean {
  return GREETING_PATTERNS.some((pattern) => pattern.test(question.trim()));
}

/**
 * Classify the exact latest user question and return the matching answer
 * in the selected language (default English).
 * Stateless: conversation history is never consulted, so a response can only
 * ever come from the question passed in — never from a previous answer.
 */
export function getAnswer(
  question: string,
  lang: Language = "en"
): ChatMessage {
  const text = question.trim();

  let best: TopicRule | null = null;
  let bestScore = 0;
  for (const topic of TOPICS) {
    let score = 0;
    for (const pattern of topic.patterns) {
      if (pattern.test(text)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = topic;
    }
  }

  if (HIGH_RISK_PATTERNS.some((pattern) => pattern.test(text))) {
    if (best && bestScore > 0) {
      return {
        role: "assistant",
        text: `${best.answer[lang]} ${ADVOCATE_REFERRAL[lang]}`,
        offerHelp: true,
      };
    }
    return { role: "assistant", text: HIGH_RISK_ANSWER[lang], offerHelp: true };
  }

  if (best && bestScore > 0) {
    return { role: "assistant", text: best.answer[lang] };
  }

  if (GREETING_PATTERNS.some((pattern) => pattern.test(text))) {
    return { role: "assistant", text: GREETING_ANSWER[lang] };
  }

  return { role: "assistant", text: SCOPE_ANSWER[lang], offerHelp: true };
}
