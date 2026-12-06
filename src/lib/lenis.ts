import type Lenis from 'lenis'

/**
 * Instância única do Lenis, compartilhada fora do ciclo de renderização do React.
 * Componentes acessam a instância no momento do evento (clique, abertura de modal),
 * evitando re-renderizações desnecessárias.
 */
let instance: Lenis | null = null

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis
}

export const getLenis = () => instance

export const NAV_OFFSET = 72

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Rola até um elemento (ou id) usando Lenis quando disponível, com fallback nativo. */
export function scrollToTarget(target: string | HTMLElement | number, options: { immediate?: boolean } = {}) {
  const element =
    typeof target === 'string' ? document.getElementById(target.replace(/^#/, '')) : target
  if (element === null) return

  const lenis = getLenis()
  if (lenis) {
    lenis.scrollTo(element, {
      offset: typeof element === 'number' ? 0 : -NAV_OFFSET + 1,
      duration: 1.35,
      immediate: options.immediate,
    })
    return
  }

  const behavior: ScrollBehavior = options.immediate || prefersReducedMotion() ? 'auto' : 'smooth'
  if (typeof element === 'number') {
    window.scrollTo({ top: element, behavior })
  } else {
    const top = element.getBoundingClientRect().top + window.scrollY - NAV_OFFSET + 1
    window.scrollTo({ top, behavior })
  }
}
