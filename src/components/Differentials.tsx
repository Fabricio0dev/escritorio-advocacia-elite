import { motion } from 'framer-motion'
import { SectionHeading } from './ui/SectionHeading.tsx'
import { Monogram } from './ui/Monogram.tsx'
import { Reveal } from './ui/Reveal.tsx'
import { EASE_LUXE, VIEWPORT_ONCE } from '../lib/motion.ts'
import { firmData } from '../config/firmData.ts'

const MARQUEE_WORDS = ['Prevenção', 'Estratégia', 'Governança', 'Transparência', 'Rigor técnico', 'Discrição', 'Método']

function Marquee() {
  const sequence = [...MARQUEE_WORDS, ...MARQUEE_WORDS]
  return (
    <div className="relative mt-24 overflow-clip border-y border-line py-8 mask-fade-x lg:mt-32" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-10 motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-10">
            {sequence.map((word, i) => (
              <span key={`${copy}-${i}`} className="flex items-center gap-10">
                <span className="font-display text-[clamp(2.6rem,6vw,5.4rem)] font-medium italic leading-none text-outline-gold">
                  {word}
                </span>
                <Monogram size={22} showAmpersand={false} className="text-gold/40" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Differentials() {
  return (
    <section id="diferenciais" aria-labelledby="diferenciais-title" className="relative overflow-clip bg-ink pt-24 sm:pt-32 lg:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-architect-grid opacity-40 mask-fade-b" aria-hidden="true" />
      <div className="container-luxe relative grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              index="03"
              label="Diferenciais"
              titleId="diferenciais-title"
              title={['Uma prática', <>construída sobre</>, <em key="criterio">critério.</em>]}
              intro="Princípios que orientam a forma de trabalhar — da primeira conversa ao acompanhamento contínuo de cada demanda."
            />
            <Reveal delay={0.3}>
              <div className="mt-12 hidden max-w-sm items-center gap-5 rounded-[22px] border border-line bg-surface/60 p-5 lg:flex">
                <Monogram size={52} className="shrink-0 text-gold" strokeWidth={1.1} />
                <p className="text-[0.86rem] leading-relaxed text-mist">
                  Sem promessas de resultado: compromisso com análise técnica, transparência e responsabilidade.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-7">
          {firmData.differentials.map((item, index) => (
            <motion.li
              key={item.title}
              className="group relative border-t border-line py-9 last:border-b sm:py-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.9, delay: 0.05, ease: EASE_LUXE }}
            >
              <span
                className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-gold/[0.07] to-transparent transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-x-100"
                aria-hidden="true"
              />
              <span
                className="absolute -top-px left-0 h-px w-0 bg-gold transition-[width] duration-700 ease-[var(--ease-luxe)] group-hover:w-full"
                aria-hidden="true"
              />
              <div className="relative grid grid-cols-[3rem_1fr] gap-x-4 sm:grid-cols-[5rem_1fr]">
                <span className="pt-2 font-mono text-[0.72rem] text-gold/80 transition-colors duration-500 group-hover:text-gold">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-10">
                  <h3 className="font-display text-[1.95rem] font-medium leading-[1.05] text-ivory transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:translate-x-1.5 sm:text-[2.25rem]">
                    {item.title}
                  </h3>
                  <p className="text-[0.98rem] leading-relaxed text-mist md:pt-1.5">{item.description}</p>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>

      <Marquee />
    </section>
  )
}
