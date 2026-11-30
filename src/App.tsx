import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'

const Home = lazy(() =>
  import('./pages/Home').then((module) => ({ default: module.Home })),
)
const About = lazy(() =>
  import('./pages/About').then((module) => ({ default: module.About })),
)
const Objectives = lazy(() =>
  import('./pages/Objectives').then((module) => ({
    default: module.Objectives,
  })),
)
const Activities = lazy(() =>
  import('./pages/Activities').then((module) => ({
    default: module.Activities,
  })),
)
const Organization = lazy(() =>
  import('./pages/Organization').then((module) => ({
    default: module.Organization,
  })),
)
const Constitution = lazy(() =>
  import('./pages/Constitution').then((module) => ({
    default: module.Constitution,
  })),
)
const Contact = lazy(() =>
  import('./pages/Contact').then((module) => ({ default: module.Contact })),
)
const NotFound = lazy(() =>
  import('./pages/NotFound').then((module) => ({ default: module.NotFound })),
)

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(id)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else {
          window.scrollTo(0, 0)
        }
      })
      return () => cancelAnimationFrame(frame)
    }

    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

function RouteFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center pt-24">
      <span className="animate-pulse font-display text-6xl text-accent">π</span>
    </div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <div className="relative min-h-screen overflow-clip">
      <div className="grain" aria-hidden="true" />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-accent-foreground"
      >
        Skip to content
      </a>
      <ScrollManager />
      <SiteHeader />
      <main id="main-content" key={location.pathname} className="page-enter">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/objectives" element={<Objectives />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/organization" element={<Organization />} />
            <Route path="/constitution" element={<Constitution />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  )
}
