import { createContext, useContext } from 'react'

/**
 * Ações globais da página inicial: abrir a triagem, o detalhe de uma área ou um artigo.
 * Em páginas secundárias (ex.: Política de Privacidade) o contexto é `null`
 * e os componentes recorrem a links comuns para a página inicial.
 */
export interface SiteActions {
  openConsultation: (areaId?: string) => void
  openArea: (areaId: string) => void
  openArticle: (slug: string) => void
}

export const SiteActionsContext = createContext<SiteActions | null>(null)

export const useSiteActions = () => useContext(SiteActionsContext)

/** Indica se a intro (preloader) terminou — usado para disparar a coreografia da Hero. */
export const IntroContext = createContext<boolean>(true)

export const useIntroDone = () => useContext(IntroContext)
