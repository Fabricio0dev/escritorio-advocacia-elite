import { useRef, type PointerEvent } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { Button } from './ui/Button.tsx'
import { DrawLine, LineReveal, Reveal } from './ui/Reveal.tsx'
import { EASE_LUXE } from '../lib/motion.ts'
import { scrollToTarget } from '../lib/lenis.ts'
import { useFinePointer } from '../hooks/useMediaQuery.ts'
import { useIntroDone, useSiteActions } from '../context/SiteActions.ts'
import { firmData } from '../config/firmData.ts'

const { hero } = firmData

/** Destaca a palavra de ênfase em itálico editorial. */
function renderLine(line: string) {
  const index = line.indexOf(hero.emphasis)
  if (index === -1) return line
  return (
    <>
      {line.slice(0, index)}
      <em>{hero.emphasis}</em>
      {line.slice(index + hero.emphasis.length)}
    </>
  )
}

export function Hero() {
  const intro = useIntroDone()
  const actions = useSiteActions()
  const reduce = useReducedMotion()
  const finePointer = useFinePointer()
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const artY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '16%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '9%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.15])

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 50, damping: 18 })
  const smoothY = useSpring(pointerY, { stiffness: 50, damping: 18 })

  const handlePointer = (event: PointerEvent<HTMLElement>) => {
    if (!finePointer || reduce) return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-labelledby="hero-title"
      onPointerMove={handlePointer}
      className="relative isolate flex min-h-[100svh] flex-col overflow-clip bg-obsidian"
    >
      {/* Ambiente: grade, iluminação e colunas */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-architect-grid opacity-70 mask-radial-fade" />
        <div className="absolute -right-[18%] -top-[28%] size-[62rem] rounded-full bg-[radial-gradient(circle,rgb(198_168_124/0.17),transparent_62%)]" />
        <div className="absolute -bottom-[30%] -left-[20%] size-[52rem] rounded-full bg-[radial-gradient(circle,rgb(56_72_102/0.22),transparent_65%)]" />
        <div className="container-luxe relative hidden h-full lg:block">
          {[25, 50, 75].map((position, i) => (
            <div key={position} className="absolute inset-y-0" style={{ left: `${position}%` }}>
              <DrawLine
                vertical
                trigger={intro}
                delay={0.2 + i * 0.12}
                className="h-full w-px bg-gradient-to-b from-gold/0 via-gold/[0.09] to-gold/0"
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-obsidian" />
      </div>

      {/* Composição arquitetônica */}
      <motion.div
        className="pointer-events-none absolute bottom-0 right-[-38%] -z-[5] h-[78%] w-[150%] opacity-40 sm:right-[-18%] sm:w-[95%] sm:opacity-55 lg:right-[-2%] lg:h-[92%] lg:w-[50%] lg:opacity-100"
        style={{ y: artY }}
        aria-hidden="true"
      >
        <HeroArchitecture draw={intro} pointerX={smoothX} pointerY={smoothY} />
      </motion.div>

      <motion.div style={{ y: textY, opacity: fade }} className="container-luxe relative flex flex-1 flex-col justify-center pb-16 pt-36 lg:pb-20 lg:pt-40">
        <div className="max-w-[54rem]">
          <div className="flex items-center gap-4">
            <DrawLine trigger={intro} className="h-px w-12 bg-gold" />
            <motion.span
              className="eyebrow text-gold"
              initial={{ opacity: 0, x: -8 }}
              animate={intro ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.25, duration: 0.8, ease: EASE_LUXE }}
            >
              {hero.eyebrow}
            </motion.span>
          </div>

          <LineReveal
            as="h1"
            id="hero-title"
            trigger={intro}
            delay={0.15}
            stagger={0.1}
            lines={hero.titleLines.map(renderLine)}
            className="mt-8 font-display text-[clamp(2.85rem,7.4vw,7.4rem)] font-medium leading-[0.96] tracking-[-0.022em] text-ivory"
          />

          <Reveal trigger={intro} delay={0.55}>
            <p className="mt-8 max-w-[34rem] text-[1.05rem] leading-[1.75] text-mist sm:text-[1.125rem]">{hero.lead}</p>
          </Reveal>

          <Reveal trigger={intro} delay={0.7}>
            <div className="mt-11 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
              <Button size="lg" arrow magnetic onClick={() => actions?.openConsultation()}>
                {hero.primaryCta}
              </Button>
              <a
                href="#atuacao"
                onClick={(event) => {
                  event.preventDefault()
                  scrollToTarget('atuacao')
                }}
                className="group inline-flex min-h-11 items-center gap-3 text-[0.92rem] font-medium text-ivory"
              >
                <span className="link-draw pb-1">{hero.secondaryCta}</span>
                <span className="inline-flex size-9 items-center justify-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-gold group-hover:text-gold">
                  <ArrowDown className="size-4 transition-transform duration-500 ease-[var(--ease-luxe)] group-hover:translate-y-0.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </motion.div>

      {/* Rodapé da Hero */}
      <Reveal trigger={intro} delay={0.95} y={12} className="container-luxe relative pb-8">
        <div className="flex items-end justify-between gap-6 border-t border-line pt-6">
          <ul className="flex flex-1 flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-12 sm:gap-y-3">
            {hero.captions.map((caption, i) => (
              <li key={caption} className="flex items-center gap-3 sm:whitespace-nowrap">
                <span className="font-mono text-[0.68rem] text-gold">{String(i + 1).padStart(2, '0')}</span>
                <span className="eyebrow text-[0.62rem] text-mist">{caption}</span>
              </li>
            ))}
          </ul>
          <div className="hidden flex-col items-center gap-3 md:flex" aria-hidden="true">
            <span className="eyebrow text-[0.58rem] text-mist [writing-mode:vertical-rl]">Role</span>
            <span className="relative block h-14 w-px overflow-clip bg-line">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-gold"
                animate={reduce ? undefined : { y: ['-100%', '200%'] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/* -------------------------------------------------------------------------- */

interface ArchitectureProps {
  draw: boolean
  pointerX: MotionValue<number>
  pointerY: MotionValue<number>
}

/** Arcos concêntricos, colunas e óculo — uma "planta" arquitetônica em camadas de profundidade. */
function HeroArchitecture({ draw, pointerX, pointerY }: ArchitectureProps) {
  const backX = useTransform(pointerX, (v) => v * -10)
  const backY = useTransform(pointerY, (v) => v * -8)
  const midX = useTransform(pointerX, (v) => v * 16)
  const midY = useTransform(pointerY, (v) => v * 12)
  const frontX = useTransform(pointerX, (v) => v * 28)
  const frontY = useTransform(pointerY, (v) => v * 20)

  const stroke = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1,
    vectorEffect: 'non-scaling-stroke' as const,
  }

  const path = (delay: number, duration = 1.8) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: draw ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 },
    transition: {
      pathLength: { delay, duration, ease: EASE_LUXE },
      opacity: { delay, duration: 0.2 },
    },
  })

  return (
    <svg viewBox="0 0 560 720" preserveAspectRatio="xMidYMax meet" className="h-full w-full text-gold">
      <defs>
        <linearGradient id="hero-arch-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C6A87C" stopOpacity="0.16" />
          <stop offset="70%" stopColor="#C6A87C" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#C6A87C" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hero-ray" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DEC39B" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#DEC39B" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Camada posterior */}
      <motion.g style={{ x: backX, y: backY }}>
        <motion.path d="M20 720 V318 A260 260 0 0 1 540 318 V720" {...stroke} strokeOpacity={0.22} {...path(0.1, 2.2)} />
        <motion.path d="M60 720 V326 A220 220 0 0 1 500 326 V720" {...stroke} strokeOpacity={0.32} {...path(0.25, 2)} />
        {[100, 180, 260, 340, 420].map((y, i) => (
          <motion.line key={y} x1="0" y1={y + 300} x2="560" y2={y + 300} {...stroke} strokeOpacity={0.06} {...path(0.4 + i * 0.05, 1.4)} />
        ))}
      </motion.g>

      {/* Camada intermediária */}
      <motion.g style={{ x: midX, y: midY }}>
        <motion.path
          d="M130 720 V370 A150 150 0 0 1 430 370 V720 Z"
          fill="url(#hero-arch-light)"
          initial={{ opacity: 0 }}
          animate={{ opacity: draw ? 1 : 0 }}
          transition={{ delay: 0.9, duration: 1.6 }}
        />
        <motion.path d="M130 720 V370 A150 150 0 0 1 430 370 V720" {...stroke} strokeOpacity={0.75} {...path(0.35, 1.9)} />
        <motion.path d="M152 720 V374 A128 128 0 0 1 408 374 V720" {...stroke} strokeOpacity={0.3} {...path(0.5, 1.8)} />
        <motion.circle cx="280" cy="318" r="34" {...stroke} strokeOpacity={0.7} {...path(0.75, 1.3)} />
        <motion.circle cx="280" cy="318" r="22" {...stroke} strokeOpacity={0.3} {...path(0.85, 1.2)} />
        {[196, 238, 322, 364].map((x, i) => (
          <motion.line key={x} x1={x} y1="440" x2={x} y2="720" {...stroke} strokeOpacity={0.24} {...path(0.7 + i * 0.06, 1.3)} />
        ))}
        <motion.line x1="130" y1="440" x2="430" y2="440" {...stroke} strokeOpacity={0.4} {...path(0.9, 1.1)} />
        <motion.line x1="0" y1="664" x2="560" y2="664" {...stroke} strokeOpacity={0.35} {...path(1, 1.4)} />
      </motion.g>

      {/* Camada frontal: monograma e cotas */}
      <motion.g style={{ x: frontX, y: frontY }}>
        <g transform="translate(232 520) scale(1.5)">
          <motion.polyline points="14,20 24,44 34,20" {...stroke} strokeWidth={1.2} {...path(1.05, 0.9)} />
          <motion.polyline points="30,44 40,20 50,44" {...stroke} strokeWidth={1.2} {...path(1.2, 0.9)} />
          <motion.line x1="33.75" y1="35" x2="46.25" y2="35" {...stroke} strokeWidth={1.2} {...path(1.55, 0.4)} />
        </g>
        <motion.line x1="545" y1="318" x2="545" y2="664" {...stroke} strokeOpacity={0.4} {...path(1.2, 1.2)} />
        {[318, 404, 490, 576, 664].map((y, i) => (
          <motion.line key={y} x1="539" y1={y} x2="551" y2={y} {...stroke} strokeOpacity={0.5} {...path(1.3 + i * 0.05, 0.4)} />
        ))}
        <motion.line x1="560" y1="40" x2="300" y2="300" stroke="url(#hero-ray)" strokeWidth={1} {...path(1.1, 1.6)} />
        <motion.line x1="560" y1="110" x2="340" y2="330" stroke="url(#hero-ray)" strokeWidth={1} {...path(1.25, 1.6)} />
      </motion.g>
    </svg>
  )
}
