import { cn } from '@heroui/react'

const formulas = [
  { text: 'E = mc²', className: 'left-0 top-[15%] float-a' },
  { text: 'a² + b² = c²', className: 'right-0 top-[5%] float-b' },
  { text: '∫ eˣ dx', className: 'bottom-[18%] left-[2%] float-b' },
  { text: 'sin²θ + cos²θ = 1', className: 'bottom-[5%] right-0 float-a' },
]

export function Orbital({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative mx-auto aspect-square w-full max-w-[540px]',
        className,
      )}
    >
      <div className="absolute inset-0 rounded-full bg-surface/20 backdrop-blur-[1px]" />

      <svg
        viewBox="0 0 520 520"
        className="absolute inset-0 size-full text-foreground/20"
      >
        <defs>
          <radialGradient id="orb-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.14" />
            <stop offset="62%" stopColor="var(--accent)" stopOpacity="0.04" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="260" cy="260" r="252" fill="url(#orb-glow)" />
        <circle
          cx="260"
          cy="260"
          r="250"
          fill="none"
          stroke="currentColor"
          strokeDasharray="2 8"
        />
        <circle cx="260" cy="260" r="206" fill="none" stroke="currentColor" />
        <circle
          cx="260"
          cy="260"
          r="160"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeDasharray="1 6"
        />

        <ellipse
          cx="260"
          cy="260"
          rx="248"
          ry="122"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.75"
          transform="rotate(-27 260 260)"
        />
        <ellipse
          cx="260"
          cy="260"
          rx="248"
          ry="122"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.45"
          transform="rotate(55 260 260)"
        />

        <g
          className="spin-slow"
          style={{ transformOrigin: '260px 260px' }}
        >
          <circle cx="260" cy="10" r="4.5" fill="var(--accent)" />
          <circle cx="260" cy="510" r="2.5" fill="var(--violet)" />
          <circle cx="510" cy="260" r="2" fill="var(--amber)" />
        </g>
        <g
          className="spin-slow-reverse"
          style={{ transformOrigin: '260px 260px' }}
        >
          <circle cx="10" cy="260" r="3.5" fill="var(--amber)" />
          <circle cx="260" cy="260" r="252" fill="none" stroke="none" />
        </g>

        <line
          x1="260"
          y1="6"
          x2="260"
          y2="18"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <line
          x1="260"
          y1="502"
          x2="260"
          y2="514"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <line
          x1="6"
          y1="260"
          x2="18"
          y2="260"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <line
          x1="502"
          y1="260"
          x2="514"
          y2="260"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>

      <div className="absolute inset-[23%] rounded-full border border-dashed border-accent/25 spin-slow" />

      <div className="absolute inset-[28%] grid place-items-center rounded-full border border-border bg-surface shadow-[0_30px_80px_-30px_rgba(6,40,34,0.35)]">
        <div className="text-center">
          <div className="-mt-1 font-display text-[clamp(4rem,9vw,7.5rem)] leading-none tracking-[-0.04em] text-accent">
            π
          </div>
          <div className="mt-1 font-mono-ui text-[9px] uppercase tracking-[0.3em] text-muted">
            3.14159…
          </div>
        </div>
      </div>

      {formulas.map((formula) => (
        <span
          key={formula.text}
          className={cn(
            'absolute rounded-full border border-border bg-background/85 px-3 py-1.5 font-mono-ui text-[9px] text-foreground/70 shadow-sm backdrop-blur sm:text-[10px]',
            formula.className,
          )}
        >
          {formula.text}
        </span>
      ))}

      <span className="absolute left-0 top-0 size-3 border-l border-t border-foreground/25" />
      <span className="absolute right-0 top-0 size-3 border-r border-t border-foreground/25" />
      <span className="absolute bottom-0 left-0 size-3 border-b border-l border-foreground/25" />
      <span className="absolute bottom-0 right-0 size-3 border-b border-r border-foreground/25" />
    </div>
  )
}
