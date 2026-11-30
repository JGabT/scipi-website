import { Button, Card, Chip } from '@heroui/react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  FlaskConical,
  Presentation,
  Rocket,
  Sigma,
  Sparkles,
  Trophy,
  type LucideIcon,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { GalleryGrid } from '../components/GalleryGrid'
import {
  ArrowLink,
  Container,
  Eyebrow,
  PageHero,
  Reveal,
  Section,
  SectionHeading,
} from '../components/ui'
import { activities, news, site } from '../data/site'

const activityIcons: Record<
  (typeof activities)[number]['icon'],
  LucideIcon
> = {
  flask: FlaskConical,
  sigma: Sigma,
  rocket: Rocket,
  book: BookOpen,
  presentation: Presentation,
  trophy: Trophy,
}

export function Activities() {
  const navigate = useNavigate()

  return (
    <>
      <PageHero
        index="03"
        eyebrow="Programs & activities"
        metaTitle="Programs & activities"
        title={
          <>
            Room to explore.
            <br />
            Room to <span className="italic text-accent">build</span>.
          </>
        }
        description="Experiments, challenges, projects, tutorials, workshops, and academic engagements — the many ways Sci-π turns curiosity into capability."
      />

      <Section>
        <Container>
          <Reveal>
            <SectionHeading
              index="03.1"
              eyebrow="What we do"
              title="Programs built around questions."
              text="Each program area gives learners a different way in: a demonstration to watch, a problem to solve, a project to build, or a room to learn together."
            />
          </Reveal>

          <div className="mt-14 grid gap-4 lg:grid-cols-2">
            {activities.map((activity, index) => {
              const Icon = activityIcons[activity.icon]
              return (
                <Reveal key={activity.title} delay={index * 55}>
                  <Card
                    variant="secondary"
                    className="group relative h-full overflow-hidden rounded-[1.7rem] border border-border p-0 shadow-none transition-colors duration-300 hover:border-accent/40"
                  >
                    <Card.Content className="gap-0 p-7 sm:p-8">
                      <div className="flex items-start justify-between gap-4">
                        <span className="grid size-12 place-items-center rounded-2xl border border-border bg-surface text-accent transition-colors duration-300 group-hover:bg-accent-soft">
                          <Icon className="size-5" strokeWidth={1.6} />
                        </span>
                        <div className="flex items-center gap-3">
                          <Chip
                            size="sm"
                            color="accent"
                            variant="soft"
                            className="font-mono-ui text-[9px] uppercase"
                          >
                            {activity.tag}
                          </Chip>
                          <span className="font-mono-ui text-[9px] text-muted">
                            0{index + 1}
                          </span>
                        </div>
                      </div>
                      <h3 className="mt-9 font-display text-[1.7rem] leading-tight tracking-[-0.02em] sm:text-[1.9rem]">
                        {activity.title}
                      </h3>
                      <p className="mt-3 max-w-lg text-[13px] leading-[1.75] text-muted">
                        {activity.text}
                      </p>
                      <div className="mt-8 flex items-center justify-between border-t border-border/70 pt-4">
                        <span className="font-mono-ui text-[9px] uppercase text-muted">
                          Sci-π / Programs
                        </span>
                        <span className="font-mono-ui text-[9px] uppercase text-muted">
                          0{index + 1} — 06
                        </span>
                      </div>
                    </Card.Content>
                  </Card>
                </Reveal>
              )
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <ArrowLink to="/objectives">See the objectives behind these programs</ArrowLink>
            <ArrowLink to="/organization#membership">Join the organization</ArrowLink>
          </div>
        </Container>
      </Section>

      <section
        id="gallery"
        className="scroll-mt-24 border-y border-border/80 bg-surface/40 py-20 lg:py-28"
      >
        <Container>
          <Reveal>
            <SectionHeading
              index="03.2"
              eyebrow="Gallery"
              title="Memories, in the making."
              text="A growing collection of moments from Sci-π activities, experiments, workshops, projects, presentations, competitions, meetings, and school events."
            />
          </Reveal>

          <Reveal className="mt-12" delay={80}>
            <GalleryGrid />
          </Reveal>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <p className="max-w-2xl font-mono-ui text-[9px] uppercase leading-[1.8] text-muted">
              Note: activity albums are being curated. The gallery currently
              features moments from Science Fair 2026 and our organization
              portrait; more photos will be added throughout the year.
            </p>
            <a
              href={site.galleryAlbum}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-accent"
            >
              View the full album
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </Container>
      </section>

      <Section id="news">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Eyebrow index="03.3">News & events</Eyebrow>
                <h2 className="mt-5 font-display text-4xl leading-[1.04] tracking-[-0.03em] sm:text-5xl">
                  From the
                  <br />
                  <span className="italic text-accent">organization</span>.
                </h2>
                <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-muted">
                  Announcements, milestones, and stories from Sci-π. New updates
                  will be posted here as the school year unfolds.
                </p>
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent"
                >
                  Follow on Facebook
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </Reveal>

            <div className="lg:col-span-8">
              <div className="space-y-4">
                {news.map((item, index) => (
                  <Reveal key={item.title} delay={index * 70}>
                    <Card
                      variant="secondary"
                      className="rounded-[1.5rem] border border-border p-0 shadow-none transition-colors duration-300 hover:border-accent/40"
                    >
                      <Card.Content className="gap-0 p-6 sm:p-7">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span className="grid size-9 place-items-center rounded-full bg-accent-soft text-accent-soft-foreground">
                              {index === 0 ? (
                                <Sparkles className="size-4" />
                              ) : (
                                <CalendarDays className="size-4" />
                              )}
                            </span>
                            <Chip
                              size="sm"
                              color="accent"
                              variant="soft"
                              className="font-mono-ui text-[9px] uppercase"
                            >
                              {item.tag}
                            </Chip>
                          </div>
                          <span className="font-mono-ui text-[9px] uppercase text-muted">
                            {item.date}
                          </span>
                        </div>
                        <h3 className="mt-6 font-display text-2xl leading-tight">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 max-w-2xl text-[13px] leading-relaxed text-muted">
                          {item.text}
                        </p>
                      </Card.Content>
                    </Card>
                  </Reveal>
                ))}

                <Reveal delay={140}>
                  <div className="flex flex-col items-start justify-between gap-4 rounded-[1.5rem] border border-dashed border-border px-6 py-6 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-mono-ui text-[9px] uppercase text-muted">
                        More stories soon
                      </p>
                      <p className="mt-1.5 text-[13px] text-muted">
                        This archive will grow with the organization.
                      </p>
                    </div>
                    <span className="font-display text-3xl text-border">π</span>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-border pt-16 lg:pt-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono-ui text-[9px] uppercase text-muted">
                Get involved
              </p>
              <h2 className="mt-2 font-display text-3xl tracking-[-0.03em]">
                Bring your curiosity.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                className="rounded-full px-5"
                onPress={() => navigate('/organization#membership')}
              >
                Join Sci-π
                <ArrowRight className="size-4" />
              </Button>
              <Link
                to="/contact"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-surface px-5 text-[12px] font-semibold transition-colors hover:border-accent/50"
              >
                Ask a question
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
