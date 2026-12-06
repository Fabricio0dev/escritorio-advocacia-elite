import { useEffect, useRef, useState, type RefObject } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowRight, Check, Info, Link2 } from 'lucide-react'
import { Modal, ModalCloseButton } from './ui/Modal.tsx'
import { ArticleCover } from './ui/ArticleCover.tsx'
import { formatDate, readingTime } from '../lib/format.ts'
import { copyText } from '../lib/clipboard.ts'
import { firmData } from '../config/firmData.ts'
import type { Article, ArticleBlock } from '../config/types.ts'

interface ArticleDetailProps {
  article: Article | null
  open: boolean
  onClose: () => void
  onNavigate: (slug: string) => void
}

function ReadingProgress({ containerRef }: { containerRef: RefObject<HTMLDivElement | null> }) {
  const { scrollYProgress } = useScroll({ container: containerRef })
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 34, restDelta: 0.001 })
  return (
    <motion.span
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gold-ink"
      style={{ scaleX }}
    />
  )
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case 'h3':
      return <h3 className="mt-12 font-display text-[1.85rem] font-semibold leading-tight text-graphite">{block.text}</h3>
    case 'list':
      return (
        <ul className="mt-6 flex flex-col gap-3.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-4 text-[1.06rem] leading-[1.8] text-graphite/85">
              <span className="mt-[0.85em] h-px w-4 shrink-0 bg-gold-ink" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )
    case 'quote':
      return (
        <blockquote className="my-10 border-l-2 border-gold-ink pl-6 font-display text-[1.55rem] italic leading-[1.45] text-graphite">
          {block.text}
        </blockquote>
      )
    default:
      return <p className="mt-6 text-[1.06rem] leading-[1.85] text-graphite/85">{block.text}</p>
  }
}

/** Experiência de leitura completa em modal amplo, com barra de progresso e navegação entre artigos. */
export default function ArticleDetail({ article, open, onClose, onNavigate }: ArticleDetailProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')
  const copyTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(copyTimer.current), [])

  if (!article) return null

  const articles = firmData.articles
  const index = articles.findIndex((item) => item.slug === article.slug)
  const next = articles[(index + 1) % articles.length]

  const copyLink = async () => {
    const url = new URL(window.location.href)
    url.hash = ''
    url.searchParams.set('artigo', article.slug)
    const copied = await copyText(url.toString())
    setCopyState(copied ? 'copied' : 'error')
    window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopyState('idle'), 2400)
  }

  const goToNext = () => {
    onNavigate(next.slug)
    scrollRef.current?.scrollTo({ top: 0 })
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="article-title"
      variant="reader"
      tone="light"
      scrollRef={scrollRef}
    >
      <article key={article.slug}>
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-graphite/10 bg-paper/92 px-5 py-3.5 backdrop-blur-lg sm:px-8">
          <span className="eyebrow truncate text-stone">
            Publicações <span className="text-gold-ink">/ {article.category}</span>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-graphite/15 px-4 text-[0.8rem] font-medium text-graphite transition-colors hover:border-gold-ink hover:text-gold-ink"
            >
              {copyState === 'copied' ? (
                <Check className="size-4" aria-hidden="true" />
              ) : (
                <Link2 className="size-4" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {copyState === 'copied' ? 'Link copiado' : copyState === 'error' ? 'Não foi possível copiar' : 'Copiar link'}
              </span>
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copyState === 'copied' ? 'Link copiado para a área de transferência.' : copyState === 'error' ? 'Não foi possível copiar o link.' : ''}
            </span>
            <ModalCloseButton onClose={onClose} tone="light" label="Fechar artigo" />
          </div>
          <ReadingProgress containerRef={scrollRef} />
        </div>

        <header className="relative">
          <ArticleCover index={index} category={article.category} large className="h-56 sm:h-72" />
          <div className="mx-auto max-w-[44rem] px-5 pt-10 sm:px-8 sm:pt-14">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-stone">
              <span className="text-gold-ink">{article.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
              <span aria-hidden="true">·</span>
              <span>{readingTime(article)} min de leitura</span>
            </p>
            <h2 id="article-title" className="mt-5 font-display text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.01em] text-graphite sm:text-[3.2rem]">
              {article.title}
            </h2>
            <p className="mt-6 font-display text-[1.35rem] italic leading-[1.5] text-stone">{article.excerpt}</p>
            <p className="mt-6 border-t border-graphite/10 pt-5 text-[0.8rem] text-stone">{article.author}</p>
          </div>
        </header>

        <div className="mx-auto max-w-[44rem] px-5 pb-12 sm:px-8">
          {article.body.map((block, i) => (
            <Block key={i} block={block} />
          ))}

          {article.references.length > 0 ? (
            <section aria-labelledby="article-references" className="mt-14 border-t border-graphite/10 pt-8">
              <h3 id="article-references" className="eyebrow text-gold-ink">
                Referências normativas
              </h3>
              <ul className="mt-5 flex flex-col gap-3 text-[0.9rem] leading-relaxed text-stone">
                {article.references.map((reference) => (
                  <li key={reference.label}>
                    {reference.url ? (
                      <a href={reference.url} target="_blank" rel="noopener noreferrer" className="link-draw text-graphite hover:text-gold-ink">
                        {reference.label}
                        <span className="sr-only"> (abre em nova aba)</span>
                      </a>
                    ) : (
                      reference.label
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <p className="mt-10 flex gap-3 rounded-2xl border border-graphite/12 bg-paper-3 p-5 text-[0.85rem] leading-relaxed text-stone">
            <Info className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden="true" />
            Conteúdo de caráter informativo, elaborado com base na legislação vigente na data de publicação. Não constitui
            parecer jurídico nem substitui a análise individualizada de cada caso.
          </p>
        </div>

        {next && next.slug !== article.slug ? (
          <div className="border-t border-graphite/10 bg-paper-2/60">
            <button
              type="button"
              onClick={goToNext}
              className="group mx-auto flex w-full max-w-[44rem] items-center justify-between gap-6 px-5 py-8 text-left sm:px-8"
            >
              <span>
                <span className="eyebrow text-stone">Próxima publicação</span>
                <span className="mt-2 block font-display text-[1.5rem] font-semibold leading-tight text-graphite transition-colors group-hover:text-gold-ink">
                  {next.title}
                </span>
              </span>
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-graphite/20 transition-colors duration-500 group-hover:border-gold-ink group-hover:bg-gold-ink group-hover:text-paper">
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </button>
          </div>
        ) : null}
      </article>
    </Modal>
  )
}
