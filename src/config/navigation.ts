/** Links de navegação da página inicial (ids das seções). */
export const NAV_LINKS = [
  { id: 'escritorio', label: 'Escritório' },
  { id: 'atuacao', label: 'Atuação' },
  { id: 'metodologia', label: 'Metodologia' },
  { id: 'equipe', label: 'Equipe' },
  { id: 'publicacoes', label: 'Publicações' },
  { id: 'faq', label: 'FAQ' },
] as const

export const PRIVACY_PATH = 'politica-de-privacidade/'

/** URL absoluta (considerando o caminho-base do Vite) para uma página ou âncora. */
export const sitePath = (path = '') => `${import.meta.env.BASE_URL}${path}`
