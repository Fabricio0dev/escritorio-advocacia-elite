/**
 * Tipos dos dados institucionais.
 * Os valores ficam em `src/config/firmData.ts`.
 */

export type IconKey = 'building' | 'landmark' | 'scale' | 'users' | 'house' | 'fingerprint'

export type CardPattern = 'arches' | 'grid' | 'columns' | 'diagonal' | 'circles' | 'nodes'

export interface PracticeArea {
  /** Identificador estável, usado em links e na triagem. */
  id: string
  index: string
  title: string
  shortTitle: string
  icon: IconKey
  pattern: CardPattern
  /** Texto curto do card. */
  summary: string
  /** Três marcadores exibidos no card. */
  highlights: string[]
  /** "O que envolve" — texto do painel de detalhes. */
  overview: string
  preventive: string[]
  advisory: string[]
  /** Opcional: nem toda área precisa exibir atuação contenciosa. */
  litigation?: string[]
  contexts: string[]
}

export interface Partner {
  id: string
  /** Deixe vazio enquanto o nome real não for informado. */
  name: string
  role: string
  /** Ex.: "OAB/SP 000.000". Vazio = pendente de configuração. */
  oab: string
  education: string[]
  specializations: string[]
  /** IDs de `practiceAreas`. */
  areas: string[]
  bio: string
  /** Caminho a partir de /public (ex.: "images/equipe/nome.jpg"). Vazio = sem foto. */
  photo: string
  photoAlt: string
  email: string
  linkedin: string
}

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string }

export interface ArticleReference {
  label: string
  url?: string
}

export interface Article {
  slug: string
  category: string
  title: string
  excerpt: string
  /** Data ISO (AAAA-MM-DD). */
  publishedAt: string
  author: string
  body: ArticleBlock[]
  references: ArticleReference[]
}

export interface FaqItem {
  question: string
  answer: string
}

export interface Pillar {
  title: string
  description: string
}

export interface MethodStep {
  index: string
  title: string
  description: string
  activities: string[]
}

export interface Option {
  id: string
  label: string
  description?: string
}

export interface SocialLink {
  label: string
  /** URL completa. Vazio = rede não exibida. */
  url: string
}

export interface FirmData {
  /** Enquanto `true`, o site sinaliza que se trata de identidade demonstrativa. */
  isDemo: boolean
  name: string
  fullName: string
  shortName: string
  tagline: string
  description: string
  monogram: { first: string; second: string }
  registration: {
    /** Razão social da sociedade de advogados. */
    legalName: string
    /** Registro da sociedade na OAB (ex.: "OAB/SP nº 00.000"). */
    oabSociety: string
    cnpj: string
    /** Advogado(a) responsável técnico(a), quando aplicável. */
    responsibleLawyer: string
  }
  contact: {
    address: {
      street: string
      complement: string
      district: string
      city: string
      state: string
      zip: string
      mapsUrl: string
    }
    phone: string
    /** Somente dígitos com DDI e DDD, ex.: "5511999999999". */
    whatsapp: string
    email: string
    hours: string
  }
  social: SocialLink[]
  hero: {
    eyebrow: string
    titleLines: string[]
    /** Palavra da última linha exibida em itálico editorial. */
    emphasis: string
    lead: string
    primaryCta: string
    secondaryCta: string
    captions: string[]
  }
  institutional: {
    statement: string
    paragraphs: string[]
    pillars: Pillar[]
  }
  practiceAreas: PracticeArea[]
  differentials: Pillar[]
  methodology: {
    title: string
    intro: string
    steps: MethodStep[]
  }
  partners: Partner[]
  articles: Article[]
  faq: FaqItem[]
  concierge: {
    profiles: Option[]
    urgencies: Option[]
    contactTimes: Option[]
  }
  finalCta: {
    title: string
    lead: string
    cta: string
  }
  legal: {
    informativeNotice: string
    privacyUpdatedAt: string
    hostingProvider: string
    hostingPrivacyUrl: string
    dpoName: string
    dpoEmail: string
  }
  seo: {
    title: string
    description: string
    /** URL pública definitiva (com barra final). Pode ser sobrescrita pela variável SITE_URL no build. */
    siteUrl: string
    ogImage: string
    ogImageAlt: string
    locale: string
    themeColor: string
    keywords: string[]
  }
}
