import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Mail, Phone } from 'lucide-react'
import { Wordmark } from './ui/Monogram.tsx'
import { Button } from './ui/Button.tsx'
import { cn } from '../lib/cn.ts'
import { EASE_CURTAIN, EASE_LUXE } from '../lib/motion.ts'
import { scrollToTarget } from '../lib/lenis.ts'
import { lockScroll } from '../lib/scrollLock.ts'
import { telHref } from '../lib/format.ts'
import { useActiveSection } from '../hooks/useActiveSection.ts'
import { useFocusTrap } from '../hooks/useFocusTrap.ts'
import { useSiteActions } from '../context/SiteActions.ts'
import { firmData, isFilled } from '../config/firmData.ts'
import { NAV_LINKS } from '../config/navigation.ts'

const SECTION_IDS = NAV_LINKS.map((link) => link.id)

export function Navbar() {
  const actions = useSiteActions()
  const headerRef = useRef<HTMLElement>(null)
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0
    setScrolled(current > 24)
    setHidden(current > 640 && current > previous + 2)
    if (current < previous - 2) setHidden(false)
  })

  useEffect(() => {
    if (!menuOpen) return
    return lockScroll()
  }, [menuOpen])

  useFocusTrap(headerRef, menuOpen, { onEscape: () => setMenuOpen(false), initialFocus: firstMenuLinkRef })

  const goTo = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    const wasOpen = menuOpen
    setMenuOpen(false)
    window.history.replaceState(null, '', `#${id}`)
    // Aguarda a liberação da rolagem quando o menu mobile estava aberto.
    window.setTimeout(() => scrollToTarget(id), wasOpen ? 80 : 0)
  }

  const openConsultation = () => {
    setMenuOpen(false)
    actions?.openConsultation()
  }

  const showBar = !hidden || menuOpen

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      <motion.div
        className={cn(
          'relative z-[2] border-b transition-[background-color,border-color,backdrop-filter] duration-700 ease-[var(--ease-luxe)]',
          scrolled && !menuOpen
            ? 'border-line bg-obsidian/72 backdrop-blur-xl backdrop-saturate-150'
            : 'border-transparent bg-transparent',
        )}
        animate={{ y: showBar ? 0 : '-100%' }}
        transition={{ duration: 0.6, ease: EASE_LUXE }}
      >
        <nav
          aria-label="Navegação principal"
          className={cn(
            'container-luxe flex items-center justify-between gap-6 transition-[padding] duration-700 ease-[var(--ease-luxe)]',
            scrolled ? 'py-3' : 'py-5 lg:py-7',
          )}
        >
          <a
            href="#inicio"
            onClick={goTo('inicio')}
            className="rounded-sm"
            aria-label={`${firmData.name} — voltar ao início`}
          >
            <Wordmark compact={scrolled} />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={goTo(link.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative block rounded-full px-4 py-2 text-[0.84rem] tracking-[0.01em] transition-colors duration-300',
                      isActive ? 'text-ivory' : 'text-mist hover:text-ivory',
                    )}
                  >
                    {link.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-4 -bottom-px h-px bg-gold"
                        transition={{ duration: 0.5, ease: EASE_LUXE }}
                      />
                    ) : null}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="whitespace-nowrap max-md:hidden lg:max-xl:hidden" onClick={openConsultation}>
              Agendar consulta
            </Button>
            <button
              type="button"
              className="relative inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-line-strong transition-colors duration-300 hover:border-gold lg:hidden"
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? 'menu-mobile' : undefined}
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="relative block h-3 w-5" aria-hidden="true">
                <motion.span
                  className="absolute left-0 top-0 block h-px w-5 bg-ivory"
                  animate={menuOpen ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.45, ease: EASE_LUXE }}
                />
                <motion.span
                  className="absolute bottom-0 right-0 block h-px bg-ivory"
                  animate={menuOpen ? { y: -5, rotate: -45, width: 20 } : { y: 0, rotate: 0, width: 13 }}
                  transition={{ duration: 0.45, ease: EASE_LUXE }}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="menu-mobile"
            className="fixed inset-0 z-[1] flex flex-col overflow-y-auto bg-obsidian lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.75, ease: EASE_CURTAIN }}
            data-lenis-prevent
          >
            <div className="pointer-events-none absolute inset-0 bg-architect-grid opacity-60 mask-radial-fade" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(198_168_124/0.16),transparent_62%)]"
              aria-hidden="true"
            />
            <div className="container-luxe relative flex flex-1 flex-col justify-between pb-10 pt-28">
              <nav aria-label="Menu">
                <ul className="flex flex-col">
                  {NAV_LINKS.map((link, index) => (
                    <motion.li
                      key={link.id}
                      className="border-b border-line"
                      initial={{ opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.2 } }}
                      transition={{ delay: 0.25 + index * 0.05, duration: 0.6, ease: EASE_LUXE }}
                    >
                      <a
                        ref={index === 0 ? firstMenuLinkRef : undefined}
                        href={`#${link.id}`}
                        onClick={goTo(link.id)}
                        className="group flex items-baseline gap-5 py-4"
                        aria-current={active === link.id ? 'true' : undefined}
                      >
                        <span className="eyebrow w-7 text-gold">{String(index + 1).padStart(2, '0')}</span>
                        <span
                          className={cn(
                            'font-display text-[2.15rem] font-medium leading-none transition-colors duration-300 xs:text-[2.6rem]',
                            active === link.id ? 'text-gold-hover' : 'text-ivory group-hover:text-gold-hover',
                          )}
                        >
                          {link.label}
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div
                className="mt-10 flex flex-col gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                transition={{ delay: 0.55, duration: 0.6, ease: EASE_LUXE }}
              >
                <Button size="lg" arrow className="w-full" onClick={openConsultation}>
                  Agendar uma consulta
                </Button>
                <div className="flex flex-col gap-3 text-sm text-mist">
                  {isFilled(firmData.contact.email) ? (
                    <a href={`mailto:${firmData.contact.email}`} className="inline-flex items-center gap-3 hover:text-ivory">
                      <Mail className="size-4 text-gold" aria-hidden="true" /> {firmData.contact.email}
                    </a>
                  ) : null}
                  {isFilled(firmData.contact.phone) ? (
                    <a href={telHref(firmData.contact.phone)} className="inline-flex items-center gap-3 hover:text-ivory">
                      <Phone className="size-4 text-gold" aria-hidden="true" /> {firmData.contact.phone}
                    </a>
                  ) : null}
                  <p className="eyebrow text-[0.6rem] text-mist/80">{firmData.fullName}</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
