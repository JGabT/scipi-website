import { cn } from '@heroui/react'
import { ArrowUpRight } from 'lucide-react'
import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { Link } from 'react-router-dom'

export function Container({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-[86rem] px-5 sm:px-8 lg:px-10',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <section id={id} className={cn('scroll-mt-28 py-20 lg:py-28', className)}>
      {children}
    </section>
  )
}

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry?.isIntersecting) {
          el.classList.add('is-visible')
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -48px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn('reveal', className)}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}

export function Eyebrow({
  index,
  children,
  className,
  tone = 'muted',
}: {
  index?: string
  children: ReactNode
  className?: string
  tone?: 'muted' | 'invert'
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 font-mono-ui text-[10px] uppercase sm:text-[11px]',
        tone === 'invert' ? 'text-white/60' : 'text-muted',
        className,
      )}
    >
      <span className="relative flex size-1.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-40" />
        <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
      </span>
      {index ? (
        <span className={tone === 'invert' ? 'text-white/40' : 'text-accent'}>
          {index}
        </span>
      ) : null}
      <span>{children}</span>
    </span>
  )
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  text,
  className,
  align = 'split',
}: {
  index?: string
  eyebrow: string
  title: ReactNode
  text?: ReactNode
  className?: string
  align?: 'split' | 'center'
}) {
  if (align === 'center') {
    return (
      <div className={cn('mx-auto max-w-3xl text-center', className)}>
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h2 className="mt-5 font-display text-[2.55rem] leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]">
          {title}
        </h2>
        {text ? (
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
            {text}
          </p>
        ) : null}
      </div>
    )
  }

  return (
    <div className={cn('grid items-end gap-8 lg:grid-cols-12', className)}>
      <div className="lg:col-span-7">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h2 className="mt-5 font-display text-[2.55rem] leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]">
          {title}
        </h2>
      </div>
      {text ? (
        <div className="lg:col-span-5 lg:pb-2">
          <p className="max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
            {text}
          </p>
        </div>
      ) : null}
    </div>
  )
}

export function PageHero({
  index,
  eyebrow,
  title,
  metaTitle,
  description,
}: {
  index: string
  eyebrow: string
  title: ReactNode
  metaTitle: string
  description: string
}) {
  useEffect(() => {
    document.title = `${metaTitle} — Sci-π | ANHS`
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', description)
  }, [metaTitle, description])

  return (
    <section className="relative overflow-hidden border-b border-border/70 pb-16 pt-32 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-44">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
      <div className="hero-glow pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -right-10 top-16 select-none font-display text-[19rem] leading-none text-foreground/[0.035] sm:text-[26rem]">
        π
      </div>
      <Container className="relative">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <Eyebrow index={index}>{eyebrow}</Eyebrow>
            <h1 className="mt-6 max-w-4xl font-display text-[3.1rem] leading-[0.96] tracking-[-0.04em] sm:text-6xl lg:text-[5.4rem]">
              {title}
            </h1>
            <p className="mt-7 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
          </div>
          <div className="hidden justify-end lg:col-span-3 lg:flex">
            <div className="text-right">
              <span className="block font-display text-8xl leading-none text-foreground/10">
                {index}
              </span>
              <span className="mt-2 block font-mono-ui text-[10px] uppercase text-muted">
                Sci-π / {eyebrow}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export function ArrowLink({
  to,
  children,
  className,
}: {
  to: string
  children: ReactNode
  className?: string
}) {
  return (
    <Link
      to={to}
      className={cn(
        'group inline-flex items-center gap-3 text-sm font-semibold text-foreground',
        className,
      )}
    >
      <span className="link-underline">{children}</span>
      <span className="grid size-8 place-items-center rounded-full border border-border bg-surface transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </Link>
  )
}

export function Marquee({ items }: { items: string[] }) {
  const content = (
    <>
      {items.map((item) => (
        <span
          key={item}
          className="flex shrink-0 items-center gap-8 pr-8 font-mono-ui text-[10px] uppercase text-muted sm:text-[11px]"
        >
          {item}
          <span className="font-display text-base normal-case tracking-normal text-accent">
            π
          </span>
        </span>
      ))}
    </>
  )

  return (
    <div className="marquee edge-fade overflow-hidden border-y border-border/80 bg-surface/40 py-4">
      <div className="marquee-track flex w-max">
        <div className="flex">{content}</div>
        <div className="flex" aria-hidden="true">
          {content}
        </div>
      </div>
    </div>
  )
}

export function MiniStat({
  value,
  label,
}: {
  value: string
  label: string
}) {
  return (
    <div className="border-l border-border pl-4">
      <div className="font-display text-2xl leading-none text-foreground sm:text-3xl">
        {value}
      </div>
      <div className="mt-2 font-mono-ui text-[9px] uppercase text-muted sm:text-[10px]">
        {label}
      </div>
    </div>
  )
}
