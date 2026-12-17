import type { LegalProvision, LegalSource } from "../legal-sources"
import { mkProvisionGroup, mkSource, type ProvisionSpec, type SourceSpec } from "./extended-support"

type Spec = SourceSpec & { provisions: Omit<ProvisionSpec, "sourceId">[] }

const SPECS: Spec[] = [
  {
    id: "community-land-act-2016",
    title: "Community Land Act, 2016",
    citation: "Act No. 27 of 2016",
    publicationDetails: "Community Land Act, 2016 (No. 27 of 2016), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2016-09-05",
    path: "/2016/27",
    topicIds: ["community-land-natural-resources", "land-property"],
    provisions: [
      { id: "community-land-registration", section: "Registration of community land", heading: "Registration and registration of community land", summary: "Provides for identification and registration of community land in the name of a registered community and issuance of a certificate of title.", keywords: ["community land", "registration", "ardhi ya jamii", "usajili", "community title"] },
      { id: "community-land-assembly", section: "Community assembly and committee", heading: "Community governance", summary: "Establishes community assemblies and community land management committees and sets their roles in managing community land.", keywords: ["community assembly", "management committee", "mkutano wa jamii", "kamati", "governance"] },
      { id: "community-land-conversion", section: "Conversion of community land", heading: "Conversion and allocation", summary: "Sets conditions and approval processes required before community land can be converted to public or private land.", keywords: ["conversion", "allocations", "kubadilishwa", "approval", "community land"] },
      { id: "community-land-benefits", section: "Benefit sharing and disputes", heading: "Benefit sharing and dispute resolution", summary: "Provides for benefit sharing from natural resources on community land and mechanisms for resolving community land disputes.", keywords: ["benefit sharing", "natural resources", "manufaa", "maliasili", "dispute", "mgogoro"] },
    ],
  },
  {
    id: "water-act-2016",
    title: "Water Act, 2016",
    citation: "Act No. 43 of 2016",
    publicationDetails: "Water Act, 2016 (No. 43 of 2016), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2016-09-05",
    path: "/2016/43",
    topicIds: ["environment", "community-land-natural-resources"],
    provisions: [
      { id: "water-right", section: "Right to water", heading: "Right to clean and safe water", summary: "Gives effect to the constitutional right to clean and safe water in adequate quantities and reasonable standards of sanitation.", keywords: ["water", "maji", "right to water", "sanitation", "maji safi"] },
      { id: "water-resources-authority", section: "Water Resources Authority", heading: "Regulation of water resources", summary: "Establishes the Water Resources Authority to regulate, manage and protect water resources and issue water use permits.", keywords: ["wra", "water resources", "permit", "leseni ya maji", "water use"] },
      { id: "water-services", section: "Water services", heading: "Water services and providers", summary: "Regulates water services providers and requires provision of water services in accordance with the Act and county arrangements.", keywords: ["water services", "water company", "maji", "huduma za maji", "water bill"] },
      { id: "water-pollution", section: "Water pollution offences", heading: "Protection of water resources", summary: "Prohibits polluting water resources and provides for enforcement and penalties for water pollution offences.", keywords: ["pollution", "water pollution", "uchafuzi", "river", "mto", "discharge"] },
    ],
  },
  {
    id: "forest-conservation-act-2016",
    title: "Forest Conservation and Management Act, 2016",
    citation: "Act No. 34 of 2016",
    publicationDetails: "Forest Conservation and Management Act, 2016 (No. 34 of 2016), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2016-09-05",
    path: "/2016/34",
    topicIds: ["environment", "community-land-natural-resources"],
    provisions: [
      { id: "forest-protection", section: "Protection of forests", heading: "Conservation and protection of forests", summary: "Provides for protection and sustainable management of public, private and community forests and prohibits unauthorised destruction.", keywords: ["forest", "msitu", "conservation", "uhifadhi", "trees", "miti"] },
      { id: "forest-community", section: "Community forests", heading: "Community forest associations", summary: "Recognises community forest associations and provides for community participation in management of forests.", keywords: ["community forest", "cfa", "jamii", "msitu wa jamii", "participation"] },
      { id: "forest-licences", section: "Licences and permits", heading: "Licences for forest produce", summary: "Requires licences or permits for harvesting, transporting or dealing in forest produce and sets conditions.", keywords: ["licence", "permit", "logging", "forest produce", "leseni", "kukata miti"] },
      { id: "forest-offences", section: "Forest offences", heading: "Offences and penalties", summary: "Creates offences for illegal logging, encroachment, burning and other destructive activities in forests and prescribes penalties.", keywords: ["illegal logging", "encroachment", "offence", "kukata miti", "uvamizi", "fines"] },
    ],
  },
  {
    id: "emca-1999",
    title: "Environmental Management and Co-ordination Act, 1999",
    citation: "Act No. 8 of 1999",
    publicationDetails: "Environmental Management and Co-ordination Act, 1999 (No. 8 of 1999), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2000-01-14",
    path: "/1999/8",
    topicIds: ["environment", "community-land-natural-resources"],
    provisions: [
      { id: "emca-s3-right", section: "Section 3", heading: "Right to clean and healthy environment", summary: "Entitles every person to a clean and healthy environment and allows any person to bring an action to protect the environment.", keywords: ["environment", "mazingira", "clean environment", "right", "public interest", "nema"] },
      { id: "emca-s58-eia", section: "Section 58", heading: "Environmental impact assessment", summary: "Requires environmental impact assessment and a licence for projects likely to have significant environmental effects before implementation.", keywords: ["eia", "impact assessment", "environmental audit", "project", "licence", "tathmini"] },
      { id: "emca-pollution", section: "Pollution and waste control", heading: "Pollution, waste and effluent control", summary: "Prohibits discharge of pollutants and poor waste disposal and empowers NEMA to issue notices and enforce environmental standards.", keywords: ["pollution", "waste", "uchafuzi", "taka", "effluent", "dumping", "noise", "kelele"] },
      { id: "emca-sand-harvesting", section: "Environmental offences", heading: "Offences and enforcement", summary: "Creates offences for environmental violations and provides for restoration orders, fines and enforcement by NEMA and courts.", keywords: ["environmental offence", "nema", "restoration", "fine", "uchafuzi", "mazingira"] },
    ],
  },
  {
    id: "climate-change-act-2016",
    title: "Climate Change Act, 2016",
    citation: "Act No. 11 of 2016",
    publicationDetails: "Climate Change Act, 2016 (No. 11 of 2016), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2016-05-27",
    path: "/2016/11",
    topicIds: ["environment"],
    provisions: [
      { id: "climate-council", section: "National Climate Change Council", heading: "National Climate Change Council", summary: "Establishes the National Climate Change Council to coordinate and provide policy direction on climate change responses.", keywords: ["climate change", "council", "hali ya hewa", "mabadiliko ya tabia nchi", "policy"] },
      { id: "climate-mainstreaming", section: "Mainstreaming climate change", heading: "Integration into planning", summary: "Requires public and private entities to mainstream climate change considerations into planning and decision-making.", keywords: ["climate", "mainstreaming", "planning", "adaptation", "mitigation", "hati ya hewa"] },
      { id: "climate-carbon-markets", section: "Carbon markets and climate finance", heading: "Carbon credits and climate finance", summary: "Provides a framework for participation in carbon markets and climate finance subject to regulations and benefit sharing.", keywords: ["carbon credits", "carbon market", "climate finance", "carbon", "mkopo wa hewa"] },
      { id: "climate-reporting", section: "Reporting and accountability", heading: "Reporting and public participation", summary: "Requires reporting on climate actions and public participation in climate change decision-making.", keywords: ["reporting", "accountability", "public participation", "climate", "ripoti"] },
    ],
  },
  {
    id: "knchr-act-2011",
    title: "Kenya National Commission on Human Rights Act, 2011",
    citation: "Act No. 14 of 2011",
    publicationDetails: "Kenya National Commission on Human Rights Act, 2011 (No. 14 of 2011), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2011-08-30",
    path: "/2011/14",
    topicIds: ["human-rights-access-justice", "constitutional-law"],
    provisions: [
      { id: "knchr-functions", section: "Functions of the Commission", heading: "Mandate of KNCHR", summary: "Sets out the Commission's mandate to promote, protect and monitor human rights and to advise on compliance with international human rights obligations.", keywords: ["knchr", "human rights", "mandate", "haki za binadamu", "commission"] },
      { id: "knchr-complaints", section: "Complaints mechanism", heading: "Complaints about human rights violations", summary: "Empowers the Commission to receive and investigate complaints about human rights violations and to recommend remedies.", keywords: ["complaint", "violation", "investigation", "malalamiko", "ukiukaji wa haki", "knchr"] },
      { id: "knchr-access", section: "Access to remedies", heading: "Recommendations and redress", summary: "Allows the Commission to recommend compensation, prosecution or other redress and to report to Parliament.", keywords: ["redress", "compensation", "fidia", "recommendation", "parliament", "report"] },
    ],
  },
  {
    id: "ngec-act-2011",
    title: "National Gender and Equality Commission Act, 2011",
    citation: "Act No. 15 of 2011",
    publicationDetails: "National Gender and Equality Commission Act, 2011 (No. 15 of 2011), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2011-08-30",
    path: "/2011/15",
    topicIds: ["women-gender-gbv", "human-rights-access-justice", "disability-rights"],
    provisions: [
      { id: "ngec-functions", section: "Functions of the Commission", heading: "Mandate of NGEC", summary: "Establishes the National Gender and Equality Commission to promote gender equality and freedom from discrimination.", keywords: ["ngec", "gender equality", "usawa wa kijinsia", "discrimination", "commission"] },
      { id: "ngec-complaints", section: "Complaints and investigations", heading: "Complaints of discrimination", summary: "Allows the Commission to receive complaints and investigate violations of gender equality and non-discrimination principles.", keywords: ["discrimination", "complaint", "investigation", "ubaguzi", "malalamiko", "ngec"] },
      { id: "ngec-gbv", section: "Special needs and marginalised groups", heading: "Protection of marginalised groups", summary: "Requires the Commission to address the needs of marginalised groups, including women, persons with disabilities and minorities.", keywords: ["marginalised", "women", "wanawake", "disability", "minorities", "walemavu", "special needs"] },
    ],
  },
  {
    id: "fgm-prohibition-act-2011",
    title: "Prohibition of Female Genital Mutilation Act, 2011",
    citation: "Act No. 32 of 2011",
    publicationDetails: "Prohibition of Female Genital Mutilation Act, 2011 (No. 32 of 2011), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2011-09-05",
    path: "/2011/32",
    topicIds: ["women-gender-gbv", "children-rights"],
    provisions: [
      { id: "fgm-prohibition", section: "Prohibition of FGM", heading: "FGM prohibited", summary: "Prohibits the practice of female genital mutilation and makes it an offence to perform, aid, abet or procure FGM.", keywords: ["fgm", "female genital mutilation", "ukeketaji", "cut", "prohibition", "girls"] },
      { id: "fgm-offences", section: "Offences and penalties", heading: "Offences and penalties", summary: "Creates offences for performing or facilitating FGM, including on children, and provides for penalties.", keywords: ["fgm offence", "penalty", "adhabu", "ukeketaji", "criminal"] },
      { id: "fgm-protection", section: "Protection and reporting", heading: "Protection of victims and reporting", summary: "Provides for protection of victims and witnesses and encourages reporting of FGM to authorities.", keywords: ["report", "protection", "victim", "ripoti", "msaada", "child protection"] },
    ],
  },
  {
    id: "counter-trafficking-act-2010",
    title: "Counter-Trafficking in Persons Act, 2010",
    citation: "Act No. 8 of 2010",
    publicationDetails: "Counter-Trafficking in Persons Act, 2010 (No. 8 of 2010), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2010-07-30",
    path: "/2010/8",
    topicIds: ["criminal-law", "human-rights-access-justice", "children-rights"],
    provisions: [
      { id: "trafficking-offence", section: "Trafficking in persons offence", heading: "Trafficking in persons", summary: "Creates the offence of trafficking in persons through recruitment, transportation, harbouring or receipt by means of force, fraud or coercion.", keywords: ["trafficking", "usafirishaji haramu", "exploitation", "slavery", "forced labour", "trafficking"] },
      { id: "trafficking-victims", section: "Victim protection", heading: "Protection and assistance for victims", summary: "Provides for identification, protection, shelter, medical care and non-punishment of victims of trafficking.", keywords: ["victim", "protection", "shelter", "msaada", "waathiriwa", "trafficking"] },
      { id: "trafficking-reporting", section: "Reporting and enforcement", heading: "Reporting and enforcement", summary: "Requires reporting of suspected trafficking and establishes enforcement mechanisms, including the Counter-Trafficking in Persons Advisory Committee.", keywords: ["report", "enforcement", "police", "ripoti", "trafficking", "committee"] },
    ],
  },
  {
    id: "victim-protection-act-2014",
    title: "Victim Protection Act, 2014",
    citation: "Act No. 17 of 2014",
    publicationDetails: "Victim Protection Act, 2014 (No. 17 of 2014), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2014-08-15",
    path: "/2014/17",
    topicIds: ["criminal-law", "human-rights-access-justice"],
    provisions: [
      { id: "victim-rights", section: "Rights of victims", heading: "Victim rights and treatment", summary: "Recognises the rights of victims of crime to information, protection, support and fair treatment in the criminal justice system.", keywords: ["victim", "victim rights", "haki za waathiriwa", "crime", "support", "waathiriwa"] },
      { id: "victim-compensation", section: "Compensation and restitution", heading: "Compensation and restitution", summary: "Provides for compensation and restitution orders in favour of victims of crime.", keywords: ["compensation", "fidia", "restitution", "victim", "court"] },
      { id: "victim-protection-orders", section: "Protection orders", heading: "Protection of victims and witnesses", summary: "Allows courts to make protection orders and take measures to protect victims and witnesses from intimidation or harm.", keywords: ["protection order", "witness", "safety", "amri ya ulinzi", "intimidation", "victim"] },
    ],
  },
  {
    id: "basic-education-act-2013",
    title: "Basic Education Act, 2013",
    citation: "Act No. 14 of 2013",
    publicationDetails: "Basic Education Act, 2013 (No. 14 of 2013), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2013-12-13",
    path: "/2013/14",
    topicIds: ["education", "children-rights"],
    provisions: [
      { id: "education-right", section: "Right to basic education", heading: "Right to free and compulsory basic education", summary: "Guarantees free and compulsory basic education and sets out the State's duty to provide education to all children.", keywords: ["education", "elimu", "basic education", "free education", "compulsory", "school", "shule"] },
      { id: "education-admission", section: "Admission and fees", heading: "Admission and prohibited fees", summary: "Prohibits charging certain fees in public basic education and regulates admission and student retention.", keywords: ["school fees", "admission", "fees", "ada", "shule", "expulsion", "kuachishwa shule"] },
      { id: "education-quality", section: "Quality and standards", heading: "Standards and curriculum", summary: "Requires quality education, appropriate curriculum, inspection and assessment in basic education institutions.", keywords: ["curriculum", "quality", "inspection", "mtaala", "ubora", "examination"] },
      { id: "education-complaints", section: "Complaints and dispute resolution", heading: "Complaints and appeals", summary: "Provides mechanisms for complaints and appeals concerning admission, discipline and school management.", keywords: ["complaint", "appeal", "discipline", "malalamiko", "rufaa", "school board"] },
    ],
  },
  {
    id: "refugees-act-2021",
    title: "Refugees Act, 2021",
    citation: "Act No. 10 of 2021",
    publicationDetails: "Refugees Act, 2021 (No. 10 of 2021), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2022-02-04",
    path: "/2021/10",
    topicIds: ["immigration-citizenship", "human-rights-access-justice"],
    provisions: [
      { id: "refugee-status", section: "Refugee status determination", heading: "Refugee status and registration", summary: "Sets out the criteria for refugee status, registration and determination of refugee status in Kenya.", keywords: ["refugee", "asylum", "status", "mkimbizi", "registration", "hifadhi"] },
      { id: "refugee-non-refoulement", section: "Non-refoulement", heading: "Protection against return", summary: "Prohibits returning a refugee or asylum seeker to a country where their life or freedom would be threatened, subject to exceptions.", keywords: ["non-refoulement", "deportation", "return", "protection", "refugee", "kutofukuza"] },
      { id: "refugee-rights", section: "Rights and obligations of refugees", heading: "Rights of refugees", summary: "Sets out rights of refugees, including work, education, movement and access to services, and their obligations under Kenyan law.", keywords: ["refugee rights", "work permit", "education", "movement", "haki za wakimbizi"] },
      { id: "refugee-appeals", section: "Appeals and durable solutions", heading: "Appeals and durable solutions", summary: "Provides for appeals against refugee status decisions and for durable solutions including resettlement and local integration.", keywords: ["appeal", "refugee", "resettlement", "integration", "rufaa"] },
    ],
  },
  {
    id: "kenya-citizenship-immigration-act-2011",
    title: "Kenya Citizenship and Immigration Act, 2011",
    citation: "Act No. 12 of 2011",
    publicationDetails: "Kenya Citizenship and Immigration Act, 2011 (No. 12 of 2011), Laws of Kenya; as amended and published on Kenya Law.",
    effectiveDate: "2011-08-30",
    path: "/2011/12",
    topicIds: ["immigration-citizenship"],
    provisions: [
      { id: "citizenship-birth", section: "Citizenship by birth", heading: "Citizenship by birth", summary: "Sets out when a person is a citizen by birth under the Constitution and the Act.", keywords: ["citizenship", "birth", "nationality", "uraia", "kuzaliwa", "raia"] },
      { id: "citizenship-registration", section: "Citizenship by registration", heading: "Citizenship by registration and naturalisation", summary: "Governs registration of citizens, including adoption, marriage and naturalisation, and the conditions for each.", keywords: ["registration", "naturalisation", "citizenship", "usajili", "uraia", "passport"] },
      { id: "immigration-permits", section: "Immigration permits and passes", heading: "Work permits, passes and immigration control", summary: "Regulates entry, residence, work permits and passes for foreigners and establishes immigration control measures.", keywords: ["work permit", "immigration", "pass", "visa", "kibali", "mkazi", "foreigner", "mgeni"] },
      { id: "immigration-enforcement", section: "Enforcement and appeals", heading: "Deportation, removal and appeals", summary: "Provides for removal and deportation of persons unlawfully in Kenya and for appeals against immigration decisions.", keywords: ["deportation", "removal", "appeal", "immigration offence", "kufukuza", "rufaa"] },
    ],
  },
]

export const RIGHTS_SOURCES: LegalSource[] = SPECS.map((spec) => mkSource(spec))

export const RIGHTS_PROVISIONS: LegalProvision[] = SPECS.flatMap((spec) => {
  const source = RIGHTS_SOURCES.find((item) => item.id === spec.id) as LegalSource
  return mkProvisionGroup(source, spec.provisions)
})
