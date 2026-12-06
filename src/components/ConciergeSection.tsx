import { EyeOff, FileWarning, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import { SectionHeading } from './ui/SectionHeading.tsx'
import { Reveal } from './ui/Reveal.tsx'
import { ConciergeWizard } from './ConciergeWizard.tsx'
import { EASE_LUXE, VIEWPORT_ONCE } from '../lib/motion.ts'
import { trackSpotlight } from '../lib/spotlight.ts'

const ASSURANCES = [
  {
    icon: EyeOff,
    title: 'Sem armazenamento',
    text: 'As informações digitadas ficam apenas no seu navegador durante o preenchimento e não são gravadas pelo site.',
  },
  {
    icon: ShieldCheck,
    title: 'Você revisa antes de enviar',
    text: 'Ao final, uma mensagem estruturada é gerada para o canal oficial do escritório. O envio depende da sua confirmação.',
  },
  {
    icon: FileWarning,
    title: 'Sem documentos por aqui',
    text: 'Não envie documentos, relatos detalhados ou informações confidenciais por este canal. Eles serão tratados na consulta.',
  },
]

export function ConciergeSection() {
  return (
    <section id="concierge" aria-labelledby="concierge-title" className="relative overflow-clip bg-obsidian py-24 sm:py-32 lg:py-40">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-architect-grid opacity-50 mask-radial-fade" />
        <div className="absolute right-[-10%] top-[10%] size-[50rem] rounded-full bg-[radial-gradient(circle,rgb(198_168_124/0.12),transparent_62%)]" />
      </div>

      <div className="container-luxe relative grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            index="07"
            label="Concierge Jurídico"
            titleId="concierge-title"
            title={['Um primeiro contato,', <>conduzido com <em>discrição.</em></>]}
            intro="Em três etapas, organize as informações essenciais para que a equipe compreenda sua necessidade e retorne o contato pelo canal oficial."
          />
          <ul className="mt-12 flex flex-col">
            {ASSURANCES.map(({ icon: Icon, title, text }, index) => (
              <motion.li
                key={title}
                className="flex gap-5 border-t border-line py-6 last:border-b"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.8, delay: index * 0.08, ease: EASE_LUXE }}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-line-strong text-gold">
                  <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[0.98rem] font-medium text-ivory">{title}</h3>
                  <p className="mt-1.5 text-[0.88rem] leading-relaxed text-mist">{text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        <Reveal delay={0.15} className="lg:col-span-7">
          <div
            className="spotlight relative rounded-[30px] border border-line bg-surface/75 p-6 shadow-[0_50px_120px_-60px_rgb(0_0_0/0.9)] backdrop-blur-xl sm:p-10"
            onPointerMove={trackSpotlight}
          >
            <div className="relative z-10">
              <ConciergeWizard />
            </div>
          </div>
          <p className="mt-5 px-2 text-[0.76rem] leading-relaxed text-mist">
            A triagem não substitui uma consulta jurídica e o envio de mensagem não significa aceitação automática de
            representação. Consulte a{' '}
            <a href={`${import.meta.env.BASE_URL}politica-de-privacidade/`} className="text-gold underline-offset-4 hover:underline">
              Política de Privacidade
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  )
}
