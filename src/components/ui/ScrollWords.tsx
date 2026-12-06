import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'

interface Token {
  text: string
  emphasis: boolean
}

/** Converte "texto *com ênfase*" em palavras marcadas. */
function tokenize(text: string): Token[] {
  const tokens: Token[] = []
  let inEmphasis = false
  for (const raw of text.split(/\s+/)) {
    let word = raw
    if (word.startsWith('*')) {
      inEmphasis = true
      word = word.slice(1)
    }
    const emphasis = inEmphasis
    if (word.includes('*')) {
      word = word.replace('*', '')
      inEmphasis = false
    }
    tokens.push({ text: word, emphasis })
  }
  return tokens
}

function Word({ token, progress, range }: { token: Token; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  const content = token.emphasis ? <em>{token.text}</em> : token.text
  return (
    <>
      <motion.span style={{ opacity }}>{content}</motion.span>{' '}
    </>
  )
}

/** Declaração editorial cujas palavras se acendem conforme a rolagem. */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'end 0.55'] })
  const tokens = tokenize(text)

  return (
    <p ref={ref} className={className}>
      {reduce
        ? tokens.map((token, i) => (
            <span key={i}>{token.emphasis ? <em>{token.text}</em> : token.text} </span>
          ))
        : tokens.map((token, i) => (
            <Word
              key={i}
              token={token}
              progress={scrollYProgress}
              range={[i / tokens.length, Math.min(1, (i + 1.5) / tokens.length)]}
            />
          ))}
    </p>
  )
}
