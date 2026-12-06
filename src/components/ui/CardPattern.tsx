import type { CardPattern as Pattern } from '../../config/types.ts'
import { cn } from '../../lib/cn.ts'

/**
 * Grafismos arquitetônicos que dão identidade própria a cada card.
 * Puramente decorativos, em SVG, com traço fino dourado.
 */
export function CardPattern({ pattern, className }: { pattern: Pattern; className?: string }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1,
    vectorEffect: 'non-scaling-stroke' as const,
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      preserveAspectRatio="xMaxYMax slice"
      className={cn('pointer-events-none absolute inset-0 h-full w-full text-gold', className)}
    >
      {pattern === 'arches' &&
        [0, 1, 2, 3, 4, 5].map((i) => {
          const w = 340 - i * 46
          const x = 400 - w - 10 + i * 6
          return (
            <path
              key={i}
              d={`M${x} 400 V${210 + i * 20} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${210 + i * 20} V400`}
              {...common}
              strokeOpacity={0.5 - i * 0.06}
            />
          )
        })}

      {pattern === 'grid' && (
        <g strokeOpacity={0.35}>
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`v${i}`} x1={160 + i * 30} y1={140} x2={160 + i * 30} y2={400} {...common} />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`h${i}`} x1={160} y1={160 + i * 30} x2={400} y2={160 + i * 30} {...common} />
          ))}
          <rect x={250} y={250} width={60} height={60} {...common} strokeOpacity={0.9} />
        </g>
      )}

      {pattern === 'columns' && (
        <g>
          {Array.from({ length: 7 }, (_, i) => (
            <rect
              key={i}
              x={180 + i * 32}
              y={170 + (i % 2) * 18}
              width={14}
              height={260}
              {...common}
              strokeOpacity={0.22 + i * 0.05}
            />
          ))}
          <line x1={168} y1={160} x2={400} y2={160} {...common} strokeOpacity={0.45} />
          <line x1={168} y1={150} x2={400} y2={150} {...common} strokeOpacity={0.25} />
        </g>
      )}

      {pattern === 'diagonal' && (
        <g strokeOpacity={0.3}>
          {Array.from({ length: 16 }, (_, i) => (
            <line key={i} x1={140 + i * 22} y1={400} x2={400} y2={140 + i * 22} {...common} />
          ))}
        </g>
      )}

      {pattern === 'circles' && (
        <g>
          {Array.from({ length: 7 }, (_, i) => (
            <circle key={i} cx={360} cy={360} r={40 + i * 36} {...common} strokeOpacity={0.5 - i * 0.055} />
          ))}
        </g>
      )}

      {pattern === 'nodes' && (
        <g>
          {(
            [
              [220, 260],
              [290, 210],
              [350, 270],
              [300, 330],
              [380, 180],
              [240, 350],
              [370, 360],
            ] as const
          ).map(([x, y], i, points) => (
            <g key={i}>
              {points.slice(i + 1, i + 3).map(([x2, y2], j) => (
                <line key={j} x1={x} y1={y} x2={x2} y2={y2} {...common} strokeOpacity={0.3} />
              ))}
              <circle cx={x} cy={y} r={3.5} {...common} strokeOpacity={0.8} />
            </g>
          ))}
        </g>
      )}
    </svg>
  )
}
