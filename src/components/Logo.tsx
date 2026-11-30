import { cn } from '@heroui/react'
import { Link } from 'react-router-dom'

export function Logo({
  invert = false,
  className,
}: {
  invert?: boolean
  className?: string
}) {
  return (
    <Link
      to="/"
      aria-label="Sci-π home"
      className={cn('group flex items-center gap-3', className)}
    >
      <span
        className={cn(
          'relative size-11 shrink-0 overflow-hidden rounded-full border-2 bg-[#5A0B16] shadow-sm transition-colors duration-300',
          invert
            ? 'border-white/20'
            : 'border-surface group-hover:border-accent/50',
        )}
      >
        <img
          src="/logo-mark.webp"
          alt=""
          width={80}
          height={80}
          className="size-full object-cover"
        />
      </span>
      <span className="leading-none">
        <span
          className={cn(
            'block font-display text-[1.4rem] tracking-[-0.03em]',
            invert ? 'text-white' : 'text-foreground',
          )}
        >
          Sci-
          <span className={invert ? 'text-[var(--amber)]' : 'text-accent'}>
            π
          </span>
        </span>
        <span
          className={cn(
            'mt-1 block font-mono-ui text-[8.5px] uppercase tracking-[0.18em]',
            invert ? 'text-white/45' : 'text-muted',
          )}
        >
          ANHS · Science &amp; Math
        </span>
      </span>
    </Link>
  )
}
