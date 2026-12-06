import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading.tsx'
import { Button } from './ui/Button.tsx'
import { Reveal } from './ui/Reveal.tsx'
import { cn } from '../lib/cn.ts'
import { EASE_LUXE, VIEWPORT_ONCE } from '../lib/motion.ts'
import { useSiteActions } from '../context/SiteActions.ts'
import { firmData } from '../config/firmData.ts'

export function FAQ() {
  const uid = useId()
  const actions = useSiteActions()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative bg-ink py-24 sm:py-32 lg:py-40">
      <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              index="08"
              label="Perguntas Frequentes"
              titleId="faq-title"
              title={['Respostas', <>com <em>clareza.</em></>]}
              intro="Informações gerais sobre o primeiro contato e a forma de atuação do escritório."
            />
            <Reveal delay={0.25}>
              <div className="mt-10 rounded-[22px] border border-line bg-surface/60 p-6">
                <p className="font-display text-[1.35rem] leading-snug text-ivory">Não encontrou sua dúvida?</p>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-mist">
                  Inicie a triagem e a equipe retornará o contato pelo canal oficial.
                </p>
                <Button variant="outline" size="sm" arrow className="mt-5" onClick={() => actions?.openConsultation()}>
                  Iniciar conversa
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <ul className="border-b border-line">
            {firmData.faq.map((item, index) => {
              const open = openIndex === index
              const buttonId = `${uid}-q-${index}`
              const panelId = `${uid}-a-${index}`
              return (
                <motion.li
                  key={item.question}
                  className="border-t border-line"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.7, delay: Math.min(index, 4) * 0.05, ease: EASE_LUXE }}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={open ? panelId : undefined}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left sm:py-7"
                    >
                      <span className="flex items-baseline gap-5">
                        <span className="font-mono text-[0.68rem] text-gold/80">{String(index + 1).padStart(2, '0')}</span>
                        <span
                          className={cn(
                            'font-display text-[1.4rem] font-medium leading-snug transition-colors duration-300 sm:text-[1.6rem]',
                            open ? 'text-gold-hover' : 'text-ivory group-hover:text-gold-hover',
                          )}
                        >
                          {item.question}
                        </span>
                      </span>
                      <span
                        className={cn(
                          'flex size-10 shrink-0 items-center justify-center rounded-full border transition-[border-color,background-color,transform] duration-500 ease-[var(--ease-luxe)]',
                          open ? 'rotate-45 border-gold bg-gold text-graphite' : 'border-line-strong text-ivory group-hover:border-gold',
                        )}
                        aria-hidden="true"
                      >
                        <Plus className="size-4" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE_LUXE }}
                        className="overflow-clip"
                      >
                        <p className="max-w-2xl pb-8 pl-10 text-[1rem] leading-[1.8] text-mist sm:pl-11">{item.answer}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
