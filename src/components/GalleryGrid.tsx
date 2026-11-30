import { cn } from '@heroui/react'
import {
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Maximize2,
  Sigma,
  X,
  Rocket,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { galleryPhotos } from '../data/site'

const posters: {
  label: string
  code: string
  note: string
  icon: LucideIcon
  tone: string
  shape: string
}[] = [
  {
    label: 'Science activities',
    code: '01 / LAB',
    note: 'Experiments, demos, and hands-on discovery.',
    icon: FlaskConical,
    tone: 'from-[oklch(0.44_0.15_22)] to-[oklch(0.22_0.06_18)]',
    shape: 'bg-[var(--accent)]',
  },
  {
    label: 'Math challenges',
    code: '02 / MATH',
    note: 'Puzzles, problem sets, and competitions.',
    icon: Sigma,
    tone: 'from-[oklch(0.42_0.13_350)] to-[oklch(0.22_0.06_345)]',
    shape: 'bg-[var(--violet)]',
  },
  {
    label: 'STEM projects',
    code: '03 / BUILD',
    note: 'Learner-led ideas, built and tested.',
    icon: Rocket,
    tone: 'from-[oklch(0.55_0.13_72)] to-[oklch(0.27_0.06_55)]',
    shape: 'bg-[var(--amber)]',
  },
]

export function GalleryGrid() {
  const [active, setActive] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const photoCount = galleryPhotos.length

  useEffect(() => {
    if (active === null) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'Tab') {
        const root = document.querySelector('[role="dialog"]')
        if (!root) return
        const items = Array.from(
          root.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ),
        )
        if (items.length === 0) return
        const first = items[0]
        const last = items[items.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
      if (event.key === 'ArrowRight')
        setActive((current) =>
          current === null ? null : (current + 1) % photoCount,
        )
      if (event.key === 'ArrowLeft')
        setActive((current) =>
          current === null ? null : (current - 1 + photoCount) % photoCount,
        )
    }

    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [active, photoCount])

  const current = active === null ? null : galleryPhotos[active]

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {galleryPhotos.map((photo, index) => (
          <div key={photo.src} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => setActive(index)}
              className="photo-card group relative block w-full overflow-hidden rounded-3xl border border-border bg-surface text-left"
              aria-label={`View photo: ${photo.caption}`}
            >
              <div
                className={cn(
                  'overflow-hidden',
                  index === 4 ? 'aspect-[4/3]' : 'aspect-[16/10]',
                )}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="photo size-full object-cover"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="font-mono-ui text-[9px] uppercase text-white/60">
                  {photo.meta}
                </p>
                <p className="mt-1.5 font-display text-xl leading-tight">
                  {photo.caption}
                </p>
              </div>
              <span className="absolute right-4 top-4 grid size-8 place-items-center rounded-full border border-white/30 bg-black/20 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                <Maximize2 className="size-3.5" />
              </span>
            </button>
          </div>
        ))}

        {posters.map((poster) => (
          <div key={poster.code} className="break-inside-avoid">
            <div
              className={cn(
                'relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br p-6 text-white',
                poster.tone,
              )}
            >
              <div className="dot-grid pointer-events-none absolute inset-0 opacity-[0.18]" />
              <div className="pointer-events-none absolute -right-12 -top-12 size-52 rounded-full border border-white/15" />
              <div className="spin-slow pointer-events-none absolute -right-4 top-6 size-36 rounded-full border border-dashed border-white/20" />
              <div className="relative flex items-start justify-between">
                <span className="font-mono-ui text-[9px] uppercase text-white/45">
                  {poster.code}
                </span>
                <poster.icon className="size-7 text-white/60" strokeWidth={1.4} />
              </div>
              <div className="relative">
                <div className="font-display text-[1.7rem] leading-none tracking-[-0.02em]">
                  {poster.label}
                </div>
                <p className="mt-2 max-w-[15rem] text-[11px] leading-relaxed text-white/55">
                  {poster.note} Photos from this program will be added as the
                  archive grows.
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {current
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={current.caption}
              className="page-enter fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
              onClick={() => setActive(null)}
            >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close photo"
            className="absolute right-5 top-5 z-10 grid size-10 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10"
          >
            <X className="size-5" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              setActive((value) =>
                value === null
                  ? null
                  : (value - 1 + photoCount) % photoCount,
              )
            }}
            aria-label="Previous photo"
            className="absolute left-3 z-10 grid size-10 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 sm:left-8"
          >
            <ChevronLeft className="size-5" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              setActive((value) =>
                value === null ? null : (value + 1) % photoCount,
              )
            }}
            aria-label="Next photo"
            className="absolute right-3 z-10 grid size-10 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 sm:right-8"
          >
            <ChevronRight className="size-5" />
          </button>

          <figure
            className="max-h-full w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={current.src}
              alt={current.alt}
              className="mx-auto max-h-[76vh] w-auto rounded-2xl object-contain shadow-2xl"
            />
            <figcaption className="mx-auto mt-4 max-w-2xl text-center text-sm text-white/70">
              {current.caption}
              <span className="mt-1 block font-mono-ui text-[9px] uppercase text-white/40">
                {current.meta}
              </span>
            </figcaption>
          </figure>
            </div>,
            document.body,
          )
        : null}
    </>
  )
}
