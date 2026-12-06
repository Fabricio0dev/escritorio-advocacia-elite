/** Link de acessibilidade para pular diretamente ao conteúdo principal. */
export function SkipLink({ target = 'conteudo' }: { target?: string }) {
  return (
    <a
      href={`#${target}`}
      className="sr-only fixed left-4 top-4 z-[120] rounded-full bg-gold px-5 py-3 text-sm font-medium text-graphite focus:not-sr-only"
    >
      Pular para o conteúdo
    </a>
  )
}
