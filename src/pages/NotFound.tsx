import { MotionConfig } from 'framer-motion'
import { Monogram } from '../components/ui/Monogram.tsx'
import { ButtonLink } from '../components/ui/Button.tsx'
import { Reveal } from '../components/ui/Reveal.tsx'
import { firmData } from '../config/firmData.ts'
import { sitePath } from '../config/navigation.ts'

export function NotFound() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="relative isolate flex min-h-[100svh] items-center justify-center overflow-clip bg-obsidian px-6 text-center">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-architect-grid opacity-60 mask-radial-fade" aria-hidden="true" />
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(198_168_124/0.14),transparent_62%)]"
          aria-hidden="true"
        />
        <div className="flex flex-col items-center">
          <Monogram size={96} draw duration={1.1} className="text-gold" title={`Monograma ${firmData.shortName}`} />
          <Reveal trigger delay={0.5}>
            <p className="eyebrow mt-10 text-gold">Erro 404</p>
            <h1 className="mt-5 font-display text-[clamp(2.6rem,6vw,4.6rem)] font-medium leading-none text-ivory">
              Página não <em>encontrada.</em>
            </h1>
            <p className="mx-auto mt-6 max-w-md text-[1rem] leading-relaxed text-mist">
              O endereço acessado não existe ou foi alterado. Retorne à página inicial para continuar a navegação.
            </p>
            <div className="mt-10 flex justify-center">
              <ButtonLink href={sitePath()} size="lg" arrow>
                Ir para a página inicial
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </main>
    </MotionConfig>
  )
}
