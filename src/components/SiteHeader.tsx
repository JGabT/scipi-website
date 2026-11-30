import { Button, cn } from '@heroui/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { nav } from '../data/site'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'
import { Container } from './ui'

function isActive(pathname: string, to: string) {
  if (to === '/') return pathname === '/'
  return pathname === to || pathname.startsWith(`${to}/`)
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(
    () => typeof window !== 'undefined' && window.scrollY > 12,
  )
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'border-b border-border/80 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <Container className="flex h-[70px] items-center justify-between gap-4 lg:h-[84px]">
          <Logo />

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                data-active={isActive(location.pathname, item.to)}
                className={cn(
                  'link-underline py-2 text-[12.5px] font-medium tracking-[0.01em] transition-colors duration-300',
                  isActive(location.pathname, item.to)
                    ? 'text-foreground'
                    : 'text-muted hover:text-foreground',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <Button
              size="sm"
              variant="primary"
              onPress={() => navigate('/organization#membership')}
              className="hidden h-9 rounded-full px-4 text-[12px] font-semibold sm:inline-flex"
            >
              Join Sci-π
              <ArrowUpRight className="size-3.5" />
            </Button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid size-9 place-items-center rounded-full border border-border bg-surface/60 text-foreground transition-colors hover:border-accent/60 lg:hidden"
            >
              <Menu className="size-4" />
            </button>
          </div>
        </Container>
      </header>

      {open ? (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/45 backdrop-blur-sm"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="page-enter absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col border-l border-border bg-background shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div onClick={() => setOpen(false)}>
                <Logo />
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid size-9 place-items-center rounded-full border border-border bg-surface text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation"
              className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 py-6"
            >
              {nav.map((item, index) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'group flex items-center justify-between border-b border-border/60 py-4 font-display text-2xl tracking-[-0.02em] transition-colors',
                    isActive(location.pathname, item.to)
                      ? 'text-accent'
                      : 'text-foreground hover:text-accent',
                  )}
                >
                  {item.label}
                  <span className="font-mono-ui text-[9px] uppercase text-muted">
                    0{index + 1}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="border-t border-border px-5 py-5">
              <p className="font-mono-ui text-[9px] uppercase text-muted">
                Agusan National High School
              </p>
              <p className="mt-2 font-display text-lg">
                Explore. Discover. Innovate.
              </p>
              <Button
                fullWidth
                className="mt-4 rounded-full"
                onPress={() => {
                  setOpen(false)
                  navigate('/organization#membership')
                }}
              >
                Join Sci-π
                <ArrowUpRight className="size-4" />
              </Button>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  )
}
