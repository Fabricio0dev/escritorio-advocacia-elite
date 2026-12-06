import type { MouseEvent, ReactNode } from 'react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Monogram } from './ui/Monogram.tsx'
import { Pending } from './ui/Pending.tsx'
import { scrollToTarget } from '../lib/lenis.ts'
import { addressLines, telHref } from '../lib/format.ts'
import { buildWhatsAppUrl, GENERIC_CONTACT_MESSAGE } from '../lib/whatsapp.ts'
import { useSiteActions } from '../context/SiteActions.ts'
import { firmData, isFilled } from '../config/firmData.ts'
import { NAV_LINKS, PRIVACY_PATH, sitePath } from '../config/navigation.ts'

const YEAR = new Date().getFullYear()

/**
 * Tamanho da assinatura gigante do rodapé, calculado pelo número de caracteres do nome
 * (a Cormorant ocupa ~0,41em por caractere) para que qualquer nome configurado caiba
 * em cerca de 88% da largura da tela.
 */
function wordmarkSize(name: string) {
  const vw = 90 / (Math.max(name.length, 6) * 0.42)
  return `clamp(2rem, ${vw.toFixed(2)}vw, 16rem)`
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="eyebrow text-gold">{title}</h2>
      <div className="mt-6">{children}</div>
    </div>
  )
}

function ContactItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <li className="flex flex-col gap-1.5">
      <span className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-mist/85">{label}</span>
      <span className="text-[0.92rem] text-ivory/90">{children}</span>
    </li>
  )
}

export function Footer() {
  const actions = useSiteActions()
  const onHome = actions !== null
  const { contact, registration } = firmData
  const address = addressLines(contact.address)
  const whatsappUrl = buildWhatsAppUrl(GENERIC_CONTACT_MESSAGE)
  const socials = firmData.social.filter((social) => isFilled(social.url))

  const sectionLink = (id: string) => ({
    href: onHome ? `#${id}` : sitePath(`#${id}`),
    onClick: onHome
      ? (event: MouseEvent<HTMLAnchorElement>) => {
          event.preventDefault()
          scrollToTarget(id)
        }
      : undefined,
  })

  const institutional = [
    { label: 'Razão social', value: registration.legalName },
    { label: 'Registro da sociedade na OAB', value: registration.oabSociety },
    { label: 'CNPJ', value: registration.cnpj },
    { label: 'Responsável técnico(a)', value: registration.responsibleLawyer },
  ]

  return (
    <footer className="relative overflow-clip border-t border-line bg-obsidian" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Rodapé institucional
      </h2>
      <div className="pointer-events-none absolute inset-0 bg-architect-grid opacity-30 mask-fade-b" aria-hidden="true" />

      <div className="container-luxe relative pb-10 pt-20 lg:pt-28">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <a href={onHome ? '#inicio' : sitePath()} {...(onHome ? sectionLink('inicio') : {})} className="inline-flex items-center gap-4">
              <Monogram size={52} className="text-gold" strokeWidth={1.2} title={`Monograma ${firmData.shortName}`} />
              <span className="flex flex-col">
                <span className="font-display text-[1.6rem] font-semibold leading-none text-ivory">{firmData.name}</span>
                <span className="eyebrow mt-2 text-[0.6rem] text-mist">{firmData.tagline}</span>
              </span>
            </a>
            <p className="mt-7 max-w-sm text-[0.92rem] leading-relaxed text-mist">{firmData.description}</p>
            {firmData.isDemo ? (
              <p className="mt-6 max-w-sm border-l border-gold/40 pl-4 text-[0.78rem] leading-relaxed text-mist">
                Identidade demonstrativa. Os dados institucionais estão pendentes de configuração e serão publicados somente
                após validação.
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-10 lg:col-span-4">
            <Column title="Navegação">
              <ul className="flex flex-col gap-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a {...sectionLink(link.id)} className="link-draw text-[0.92rem] text-ivory/85 hover:text-ivory">
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a {...sectionLink('concierge')} className="link-draw text-[0.92rem] text-ivory/85 hover:text-ivory">
                    Concierge
                  </a>
                </li>
              </ul>
            </Column>
            <Column title="Atuação">
              <ul className="flex flex-col gap-3">
                {firmData.practiceAreas.map((area) =>
                  onHome ? (
                    <li key={area.id}>
                      <button
                        type="button"
                        onClick={() => actions.openArea(area.id)}
                        aria-haspopup="dialog"
                        className="link-draw text-left text-[0.92rem] text-ivory/85 hover:text-ivory"
                      >
                        {area.shortTitle}
                      </button>
                    </li>
                  ) : (
                    <li key={area.id}>
                      <a href={sitePath('#atuacao')} className="link-draw text-[0.92rem] text-ivory/85 hover:text-ivory">
                        {area.shortTitle}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </Column>
          </div>

          <div className="md:col-span-2 lg:col-span-4">
            <Column title="Contato">
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <ContactItem label="Endereço">
                  {address.length > 0 ? (
                    isFilled(contact.address.mapsUrl) ? (
                      <a href={contact.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-draw">
                        {address.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                        <span className="sr-only"> (abre o mapa em nova aba)</span>
                      </a>
                    ) : (
                      address.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))
                    )
                  ) : (
                    <Pending />
                  )}
                </ContactItem>
                <ContactItem label="Telefone">
                  {isFilled(contact.phone) ? (
                    <a href={telHref(contact.phone)} className="link-draw">
                      {contact.phone}
                    </a>
                  ) : (
                    <Pending />
                  )}
                </ContactItem>
                <ContactItem label="WhatsApp">
                  {whatsappUrl ? (
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-1.5">
                      Iniciar conversa <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  ) : (
                    <Pending />
                  )}
                </ContactItem>
                <ContactItem label="E-mail">
                  {isFilled(contact.email) ? (
                    <a href={`mailto:${contact.email}`} className="link-draw break-all">
                      {contact.email}
                    </a>
                  ) : (
                    <Pending />
                  )}
                </ContactItem>
                <ContactItem label="Atendimento">{isFilled(contact.hours) ? contact.hours : <Pending />}</ContactItem>
                <ContactItem label="Redes sociais">
                  {socials.length > 0 ? (
                    <span className="flex flex-wrap gap-x-4 gap-y-1">
                      {socials.map((social) => (
                        <a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-1">
                          {social.label} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          <span className="sr-only"> (abre em nova aba)</span>
                        </a>
                      ))}
                    </span>
                  ) : (
                    <Pending />
                  )}
                </ContactItem>
              </ul>
            </Column>
          </div>
        </div>

        <div className="mt-16 grid gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:gap-10">
          <dl className="grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-4">
            {institutional.map((item) => (
              <div key={item.label} className="flex flex-col gap-1.5">
                <dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-mist/85">{item.label}</dt>
                <dd className="text-[0.86rem] text-ivory/85">{isFilled(item.value) ? item.value : <Pending />}</dd>
              </div>
            ))}
          </dl>
          <p className="text-[0.78rem] leading-relaxed text-mist lg:col-span-5">{firmData.legal.informativeNotice}</p>
        </div>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-[0.78rem] text-mist">
            © {YEAR} {firmData.name}. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <a href={sitePath(PRIVACY_PATH)} className="link-draw text-[0.82rem] text-ivory/85 hover:text-ivory">
              Política de Privacidade
            </a>
            <button
              type="button"
              onClick={() => (onHome ? scrollToTarget(0) : window.scrollTo({ top: 0, behavior: 'smooth' }))}
              className="group inline-flex items-center gap-2.5 text-[0.82rem] text-ivory/85 hover:text-ivory"
            >
              Voltar ao topo
              <span className="flex size-9 items-center justify-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-gold group-hover:text-gold">
                <ArrowUp className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="pointer-events-none relative select-none overflow-clip" aria-hidden="true">
        <p
          className="translate-y-[22%] whitespace-nowrap text-center font-display font-semibold leading-none tracking-[-0.03em] text-outline-gold"
          style={{ fontSize: wordmarkSize(firmData.name) }}
        >
          {firmData.name}
        </p>
      </div>
    </footer>
  )
}
