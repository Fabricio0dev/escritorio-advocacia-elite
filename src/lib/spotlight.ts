import type { PointerEvent } from 'react'

/** Atualiza a posição do spotlight via variáveis CSS (`--mx`, `--my`) — sem re-renderizar o React. */
export function trackSpotlight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
}
