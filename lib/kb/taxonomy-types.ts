// Shared types for HAKI AI's Kenyan legal knowledge-base taxonomy.

export interface Bilingual {
  en: string
  sw: string
}

export interface BilingualList {
  en: string[]
  sw: string[]
}

export interface TopicGuide {
  overview: Bilingual
  rights: BilingualList
  steps: BilingualList
  help: BilingualList
}

export interface LegalTopic {
  id: string
  name: Bilingual
  description: Bilingual
  keywords: string[]
  sourceIds: string[]
  guide: TopicGuide
}

export interface LegalInstitution {
  id: string
  name: string
  description: string
  url: string
  topicIds: string[]
  keywords: string[]
}
