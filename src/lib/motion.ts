/** Curvas e durações compartilhadas — a coreografia do site usa poucas, sempre as mesmas. */
export const EASE_LUXE = [0.22, 1, 0.36, 1] as const
export const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const
export const EASE_SOFT = [0.4, 0, 0.2, 1] as const

export const DURATION = {
  fast: 0.35,
  base: 0.7,
  slow: 1.1,
  cinematic: 1.6,
} as const

/** Viewport padrão para animações de entrada. */
export const VIEWPORT_ONCE = { once: true, margin: '0px 0px -12% 0px' } as const
