import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { ClipPanel } from './ui/ClipPanel.tsx'
import { SectionHeading } from './ui/SectionHeading.tsx'
import { ArticleCover } from './ui/ArticleCover.tsx'
import { cn } from '../lib/cn.ts'
import { EASE_LUXE, VIEWPORT_ONCE } from '../lib/motion.ts'
import { formatShortDate, readingTime } from '../lib/format.ts'
import { useSiteActions } from '../context/SiteActions.ts'
import { firmData } from '../config/firmData.ts'
import type { Article } from '../config/types.ts'

const LAYOUT = [
  'md:col-span-2 lg:col-span-6',
  'lg:col-span-3',
  'lg:col-span-3',
  'lg:col-span-2',
  'lg:col-span-2',
  'md:col-span-2 lg:col-span-2',
]

function Meta({ article }: { article: Article }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-stone">
      <span className="text-gold-ink">{article.category}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={article.publishedAt}>{formatShortDate(article.publishedAt)}</time>
      <span aria-hidden="true">·</span>
      <span>{readingTime(article)} min de leitura</span>
    </p>
  )
}

function ArticleCard({ article, index, onOpen }: { article: Article; index: number; onOpen: () => void }) {
  const featured = index === 0

  return (
    <motion.article
      className={cn(
        'group relative flex flex-col overflow-clip rounded-[24px] border border-graphite/10 bg-paper-3 transition-[border-color,box-shadow,transform] duration-700 ease-[var(--ease-luxe)] hover:-translate-y-1 hover:border-gold-ink/35 hover:shadow-[0_30px_70px_-40px_rgb(21_23_28/0.45)] has-[:focus-visible]:border-gold-ink',
        featured && 'lg:grid lg:grid-cols-12',
        LAYOUT[index % LAYOUT.length],
      )}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 1, delay: (index % 3) * 0.08, ease: EASE_LUXE }}
    >
      <ArticleCover
        index={index}
        category={article.category}
        large={featured}
        className={cn(featured ? 'aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[26rem]' : 'aspect-[16/9]')}
      />
      <div className={cn('flex flex-1 flex-col p-6 sm:p-8', featured && 'lg:col-span-5 lg:justify-center lg:p-12')}>
        <Meta article={article} />
        <h3
          className={cn(
            'mt-4 font-display font-semibold leading-[1.08] text-graphite',
            featured ? 'text-[2rem] sm:text-[2.5rem] lg:text-[2.8rem]' : 'text-[1.6rem] sm:text-[1.75rem]',
          )}
        >
          {article.title}
        </h3>
        <p className={cn('mt-4 leading-relaxed text-stone', featured ? 'text-[1.02rem]' : 'line-clamp-3 text-[0.94rem]')}>
          {article.excerpt}
        </p>
        <button
          type="button"
          onClick={onOpen}
          aria-haspopup="dialog"
          className="mt-auto inline-flex items-center gap-2 pt-7 text-[0.88rem] font-medium text-graphite outline-none after:absolute after:inset-0 after:content-['']"
        >
          <span className="link-draw pb-0.5">Ler artigo</span>
          <span className="sr-only">: {article.title}</span>
          <span className="inline-flex size-8 items-center justify-center rounded-full border border-graphite/20 transition-colors duration-500 group-hover:border-gold-ink group-hover:bg-gold-ink group-hover:text-paper">
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </span>
        </button>
      </div>
    </motion.article>
  )
}

export function InsightsSection() {
  const actions = useSiteActions()

  return (
    <section id="publicacoes" aria-labelledby="publicacoes-title" className="relative bg-obsidian">
      <ClipPanel className="tone-light bg-paper text-graphite">
        <div className="pointer-events-none absolute inset-0 bg-architect-grid-light opacity-50 mask-fade-b" aria-hidden="true" />
        <div className="container-luxe relative py-24 sm:py-32 lg:py-40">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              tone="light"
              index="06"
              label="Publicações"
              titleId="publicacoes-title"
              title={['Inteligência jurídica,', <>com <em>rigor</em> e clareza.</>]}
            />
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-stone lg:pb-3">
              Análises informativas sobre temas jurídicos relevantes para pessoas e organizações. Não constituem parecer
              jurídico.
            </p>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:mt-20 lg:grid-cols-6">
            {firmData.articles.map((article, index) => (
              <ArticleCard
                key={article.slug}
                article={article}
                index={index}
                onOpen={() => actions?.openArticle(article.slug)}
              />
            ))}
          </div>
        </div>
      </ClipPanel>
    </section>
  )
}
