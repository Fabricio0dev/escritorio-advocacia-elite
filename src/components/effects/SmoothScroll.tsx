import { useEffect } from 'react'
import Lenis from 'lenis'
import { cancelFrame, frame, useReducedMotion, type FrameData } from 'framer-motion'
import { setLenis } from '../../lib/lenis.ts'

/**
 * Inicializa o Lenis e o conecta ao frame loop do Framer Motion, garantindo que
 * rolagem inercial e animações vinculadas ao scroll compartilhem o mesmo ciclo.
 * Desativado quando o usuário prefere movimento reduzido.
 */
export function SmoothScroll() {
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false,
      stopInertiaOnNavigate: true,
    })

    const update = (data: FrameData) => lenis.raf(data.timestamp)
    frame.update(update, true)
    setLenis(lenis)
    // Se a página já estiver bloqueada (preloader ou modal aberto), respeita o bloqueio.
    if (document.documentElement.style.overflow === 'hidden') lenis.stop()

    return () => {
      cancelFrame(update)
      setLenis(null)
      lenis.destroy()
    }
  }, [reduce])

  return null
}
