import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { SmoothScroll } from './components/effects/SmoothScroll.tsx'
import { ScrollProgress } from './components/effects/ScrollProgress.tsx'
import { CursorLight } from './components/effects/CursorLight.tsx'
import { Preloader } from './components/Preloader.tsx'
import { Navbar } from './components/Navbar.tsx'
import { Hero } from './components/Hero.tsx'
import { InstitutionalSection } from './components/InstitutionalSection.tsx'
import { PracticeAreas } from './components/PracticeAreas.tsx'
import { Differentials } from './components/Differentials.tsx'
import { MethodologyTimeline } from './components/MethodologyTimeline.tsx'
import { PartnersSection } from './components/PartnersSection.tsx'
import { InsightsSection } from './components/InsightsSection.tsx'
import { ConciergeSection } from './components/ConciergeSection.tsx'
import { FAQ } from './components/FAQ.tsx'
import { FinalCTA } from './components/FinalCTA.tsx'
import { Footer } from './components/Footer.tsx'
import { FloatingContact } from './components/FloatingContact.tsx'
import { SkipLink } from './components/ui/SkipLink.tsx'
import { IntroContext, SiteActionsContext, type SiteActions } from './context/SiteActions.ts'
import { scrollToTarget } from './lib/lenis.ts'
import { getArticle, getPracticeArea } from './config/firmData.ts'

// Modais carregados sob demanda — não pesam no carregamento inicial.
const loadAreaModal = () => import('./components/AreaDetailModal.tsx')
const loadArticle = () => import('./components/ArticleDetail.tsx')
const loadConsultation = () => import('./components/ConsultationModal.tsx')
const AreaDetailModal = lazy(loadAreaModal)
const ArticleDetail = lazy(loadArticle)
const ConsultationModal = lazy(loadConsultation)

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const initialArticleSlug = () => {
  const slug = new URLSearchParams(window.location.search).get('artigo')
  return slug && getArticle(slug) ? slug : null
}

/** Mantém `?artigo=slug` na URL para permitir o compartilhamento direto de uma publicação. */
function syncArticleUrl(slug: string | null) {
  const url = new URL(window.location.href)
  if (slug) url.searchParams.set('artigo', slug)
  else url.searchParams.delete('artigo')
  window.history.replaceState(null, '', url)
}

interface ConsultationState {
  open: boolean
  area?: string
  session: number
}

export default function App() {
  const [showPreloader] = useState(() => !prefersReducedMotion())
  const [introDone, setIntroDone] = useState(prefersReducedMotion)
  const handleReveal = useCallback(() => setIntroDone(true), [])

  const [areaId, setAreaId] = useState<string | null>(null)
  const [areaOpen, setAreaOpen] = useState(false)

  const [articleSlug, setArticleSlug] = useState<string | null>(initialArticleSlug)
  const [articleOpen, setArticleOpen] = useState(() => initialArticleSlug() !== null)

  const [consultation, setConsultation] = useState<ConsultationState>({ open: false, session: 0 })

  const areaOpenRef = useRef(false)
  useEffect(() => {
    areaOpenRef.current = areaOpen
  }, [areaOpen])

  const actions = useMemo<SiteActions>(
    () => ({
      openConsultation: (area) => {
        const fromAreaPanel = areaOpenRef.current
        setAreaOpen(false)
        const open = () => setConsultation((current) => ({ open: true, area, session: current.session + 1 }))
        // Quando acionado a partir do painel de uma área, aguarda o painel começar a sair.
        if (fromAreaPanel) window.setTimeout(open, 220)
        else open()
      },
      openArea: (id) => {
        setAreaId(id)
        setAreaOpen(true)
      },
      openArticle: (slug) => {
        setArticleSlug(slug)
        setArticleOpen(true)
        syncArticleUrl(slug)
      },
    }),
    [],
  )

  // Após a abertura, rola até a seção indicada na URL (ex.: /#atuacao).
  useEffect(() => {
    if (!introDone) return
    const id = window.location.hash.slice(1)
    if (id && document.getElementById(id)) {
      const timer = window.setTimeout(() => scrollToTarget(id), 120)
      return () => window.clearTimeout(timer)
    }
  }, [introDone])

  // Pré-carrega os modais em segundo plano depois da intro.
  useEffect(() => {
    if (!introDone) return
    const prefetch = () => {
      void loadAreaModal()
      void loadConsultation()
      void loadArticle()
    }
    if ('requestIdleCallback' in window) {
      const handle = window.requestIdleCallback(prefetch, { timeout: 4000 })
      return () => window.cancelIdleCallback(handle)
    }
    const timer = globalThis.setTimeout(prefetch, 2500)
    return () => globalThis.clearTimeout(timer)
  }, [introDone])

  const closeArticle = useCallback(() => {
    setArticleOpen(false)
    syncArticleUrl(null)
  }, [])

  const navigateArticle = useCallback((slug: string) => {
    setArticleSlug(slug)
    syncArticleUrl(slug)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={introDone}>
        <SiteActionsContext.Provider value={actions}>
          <SkipLink />
          <SmoothScroll />
          {showPreloader ? <Preloader onReveal={handleReveal} /> : null}
          <ScrollProgress />
          <CursorLight />
          <div className="grain pointer-events-none fixed inset-0 z-[55] opacity-[0.04]" aria-hidden="true" />

          <Navbar />
          <main id="conteudo" tabIndex={-1} className="outline-none">
            <Hero />
            <InstitutionalSection />
            <PracticeAreas />
            <Differentials />
            <MethodologyTimeline />
            <PartnersSection />
            <InsightsSection />
            <ConciergeSection />
            <FAQ />
            <FinalCTA />
          </main>
          <Footer />
          <FloatingContact />

          {areaId ? (
            <Suspense fallback={null}>
              <AreaDetailModal
                area={getPracticeArea(areaId) ?? null}
                open={areaOpen}
                onClose={() => setAreaOpen(false)}
                onConsult={(id) => actions.openConsultation(id)}
              />
            </Suspense>
          ) : null}

          {articleSlug ? (
            <Suspense fallback={null}>
              <ArticleDetail
                article={getArticle(articleSlug) ?? null}
                open={articleOpen}
                onClose={closeArticle}
                onNavigate={navigateArticle}
              />
            </Suspense>
          ) : null}

          {consultation.session > 0 ? (
            <Suspense fallback={null}>
              <ConsultationModal
                open={consultation.open}
                initialArea={consultation.area}
                sessionKey={consultation.session}
                onClose={() => setConsultation((current) => ({ ...current, open: false }))}
              />
            </Suspense>
          ) : null}
        </SiteActionsContext.Provider>
      </IntroContext.Provider>
    </MotionConfig>
  )
}
