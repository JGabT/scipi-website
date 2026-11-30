import { Button } from '@heroui/react'
import { ArrowLeft, Home as HomeIcon } from 'lucide-react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Container, Eyebrow } from '../components/ui'

export function NotFound() {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'Page not found — Sci-π'
  }, [])

  return (
    <section className="relative overflow-hidden pb-24 pt-40 lg:pt-48">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <Container className="relative text-center">
        <Eyebrow className="justify-center">Error 404</Eyebrow>
        <h1 className="mt-6 font-display text-[6rem] leading-none tracking-[-0.06em] text-foreground/15 sm:text-[10rem]">
          4π4
        </h1>
        <h2 className="mt-4 font-display text-4xl tracking-[-0.03em] sm:text-5xl">
          This page is an unknown.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-muted">
          The page you’re looking for may have moved, or it may never have
          existed. Either way, there’s plenty left to explore.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button className="rounded-full px-5" onPress={() => navigate('/')}>
            <HomeIcon className="size-4" />
            Back home
          </Button>
          <Button
            variant="outline"
            className="rounded-full border-border px-5"
            onPress={() => navigate(-1)}
          >
            <ArrowLeft className="size-4" />
            Go back
          </Button>
        </div>
      </Container>
    </section>
  )
}
