import type { CSSProperties } from 'react'

type Props = { className?: string; style?: CSSProperties }

const LEAF =
  'M0 0 Q8 -2 15 -9 Q20 -5 27 -11 Q32 -6 40 -10 Q45 -4 53 -7 Q56 -3 62 0 Q56 3 53 7 Q45 4 40 10 Q32 6 27 11 Q20 5 15 9 Q8 2 0 0 Z'

function Leaf({ transform, shade }: { transform: string; shade: string }) {
  return (
    <g transform={transform}>
      <path d={LEAF} fill={shade} />
      <path d="M2 0 L58 0" stroke="var(--holly-vein)" strokeWidth="1.1" strokeLinecap="round" />
    </g>
  )
}

/** Stechpalmenzweig mit drei Beeren */
export function Holly({ className, style }: Props) {
  return (
    <svg viewBox="-70 -70 140 140" className={className} style={style} aria-hidden>
      <Leaf transform="rotate(-155)" shade="var(--holly)" />
      <Leaf transform="rotate(-25)" shade="var(--holly-light)" />
      <Leaf transform="rotate(95)" shade="var(--holly)" />
      <g>
        <circle cx="-7" cy="-4" r="8" fill="var(--berry)" />
        <circle cx="8" cy="-7" r="8" fill="var(--berry-dark)" />
        <circle cx="1" cy="8" r="8" fill="var(--berry)" />
        <circle cx="-9.5" cy="-6.5" r="2.2" fill="#fff" opacity="0.7" />
        <circle cx="5.5" cy="-9.5" r="2.2" fill="#fff" opacity="0.6" />
        <circle cx="-1.5" cy="5.5" r="2.2" fill="#fff" opacity="0.7" />
      </g>
    </svg>
  )
}

export function Snowflake({ className, style }: Props) {
  const arm = (
    <g>
      <path d="M0 0 V-40" />
      <path d="M0 -14 L-8 -22 M0 -14 L8 -22" />
      <path d="M0 -26 L-6 -32 M0 -26 L6 -32" />
    </g>
  )
  return (
    <svg viewBox="-46 -46 92 92" className={className} style={style} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <g key={r} transform={`rotate(${r})`}>
            {arm}
          </g>
        ))}
      </g>
    </svg>
  )
}

export function Star({ className, style }: Props) {
  return (
    <svg viewBox="-12 -12 24 24" className={className} style={style} aria-hidden>
      <path
        d="M0 -11 L2.6 -3.6 L10.5 -3.4 L4.2 1.4 L6.5 9 L0 4.5 L-6.5 9 L-4.2 1.4 L-10.5 -3.4 L-2.6 -3.6 Z"
        fill="currentColor"
      />
    </svg>
  )
}

/** Ein gezuckertes Kipferl */
export function Kipferl({ className, style }: Props) {
  const sugar = [
    [22, 40], [30, 30], [38, 24], [46, 21], [54, 21], [62, 24], [70, 30], [78, 40],
    [27, 36], [35, 28], [43, 23], [51, 20], [59, 22], [67, 27], [74, 34],
    [33, 33], [49, 25], [57, 26], [65, 31], [41, 28],
  ]
  return (
    <svg viewBox="0 0 100 60" className={className} style={style} aria-hidden>
      <defs>
        <linearGradient id="kipferl-dough" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3d9a4" />
          <stop offset="1" stopColor="#d9a560" />
        </linearGradient>
      </defs>
      <path
        d="M8 50 C 12 46, 14 40, 18 34 C 30 14, 70 14, 82 34 C 86 40, 88 46, 92 50 C 88 52, 84 51, 80 48 C 68 32, 32 32, 20 48 C 16 51, 12 52, 8 50 Z"
        fill="url(#kipferl-dough)"
        stroke="#b98443"
        strokeWidth="1"
      />
      <g fill="#fffdf8">
        {sugar.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.6 : 1.1} />
        ))}
      </g>
    </svg>
  )
}

/** Zierlinie mit Stern in der Mitte */
export function Divider({ className }: { className?: string }) {
  return (
    <div className={`divider ${className ?? ''}`} aria-hidden>
      <span />
      <Star className="divider-star" />
      <span />
    </div>
  )
}

export function Twinkles() {
  const star = 'M0 -12 Q1 0 9 0 Q1 1 0 12 Q-1 1 -9 0 Q-1 0 0 -12'
  return (
    <svg className="twinkles screen-only" viewBox="0 0 62 50" fill="currentColor" aria-hidden>
      <path d={star} transform="translate(18 27) scale(1.55)" />
      <path d={star} transform="translate(37 10) scale(.8)" />
      <path d={star} transform="translate(47 34) scale(.55)" />
    </svg>
  )
}
