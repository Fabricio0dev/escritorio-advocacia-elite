import { getLenis } from './lenis.ts'

/**
 * Bloqueio de rolagem com contador — permite modais e menus sobrepostos
 * sem que o fechamento de um libere a página enquanto outro continua aberto.
 * Também marca a raiz da aplicação como `inert`, impedindo interação com o fundo.
 */
let locks = 0

export function lockScroll(options: { inertRoot?: boolean } = {}) {
  locks += 1
  if (locks === 1) {
    getLenis()?.stop()
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.documentElement.style.overflow = 'hidden'
    if (scrollbar > 0) document.documentElement.style.paddingRight = `${scrollbar}px`
  }
  if (options.inertRoot) document.getElementById('root')?.setAttribute('inert', '')

  let released = false
  return () => {
    if (released) return
    released = true
    locks = Math.max(0, locks - 1)
    if (options.inertRoot) document.getElementById('root')?.removeAttribute('inert')
    if (locks === 0) {
      document.documentElement.style.overflow = ''
      document.documentElement.style.paddingRight = ''
      getLenis()?.start()
    }
  }
}
