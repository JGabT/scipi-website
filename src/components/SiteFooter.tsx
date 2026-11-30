import { ArrowUp, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { FacebookIcon } from './icons'
import { Logo } from './Logo'
import { Container } from './ui'

const exploreLinks = [
  { to: '/about', label: 'About us' },
  { to: '/objectives', label: 'Goals & objectives' },
  { to: '/activities', label: 'Programs & activities' },
  { to: '/activities#gallery', label: 'Gallery' },
  { to: '/activities#news', label: 'News & events' },
]

const organizationLinks = [
  { to: '/organization', label: 'Officers & committees' },
  { to: '/organization#membership', label: 'Membership' },
  { to: '/constitution', label: 'Constitution & by-laws' },
  { to: '/contact', label: 'Contact us' },
]

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[var(--band)] text-[oklch(0.96_0.01_80)]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:64px_64px]" />
      <div className="pointer-events-none absolute -right-20 -top-32 size-[28rem] rounded-full bg-[var(--accent)]/10 blur-3xl" />

      <Container className="relative">
        <div className="border-b border-white/10 py-16 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Logo invert />
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">
                The Science and Mathematics organization of Agusan National High
                School — a home for learners who ask, test, solve, and wonder.
              </p>
              <div className="mt-7 flex flex-col gap-3 text-sm text-white/65">
                <span className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" />
                  {site.address}
                </span>
                <a
                  href={`tel:${site.pro.tel}`}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone className="size-4 shrink-0 text-[var(--accent)]" />
                  {site.pro.phone}
                </a>
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <FacebookIcon className="size-4 shrink-0 text-[var(--accent)]" />
                  Sci-π on Facebook
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
              <div>
                <h3 className="font-mono-ui text-[9px] uppercase text-white/40">
                  Explore
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {exploreLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-[13px] text-white/70 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-mono-ui text-[9px] uppercase text-white/40">
                  Organization
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {organizationLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-[13px] text-white/70 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <h3 className="font-mono-ui text-[9px] uppercase text-white/40">
                  The organization
                </h3>
                <p className="mt-4 text-[13px] leading-relaxed text-white/70">
                  School-based · Academic
                  <br />
                  Non-partisan
                  <br />
                  Senior High School
                </p>
                <p className="mt-4 font-mono-ui text-[9px] uppercase text-white/35">
                  AY 2026–2027
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative py-10">
          <div
            aria-hidden="true"
            className="select-none font-display text-[clamp(4.5rem,17vw,13rem)] leading-[0.72] tracking-[-0.06em] text-white/[0.07]"
          >
            Sci-π
          </div>
          <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] text-white/40">
              © 2026 Sci-π · Agusan National High School. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="font-mono-ui text-[9px] uppercase text-white/40">
                Explore · Discover · Innovate
              </span>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Back to top"
                className="grid size-9 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white/40 hover:text-white"
              >
                <ArrowUp className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}
