import { Avatar, Card } from '@heroui/react'
import {
  ArrowRight,
  HeartHandshake,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@heroui/react'
import {
  ArrowLink,
  Container,
  Eyebrow,
  PageHero,
  Reveal,
  Section,
  SectionHeading,
} from '../components/ui'
import { galleryPhotos, site, values } from '../data/site'
import { initials } from '../lib/names'

const valueIcons: Record<(typeof values)[number]['icon'], LucideIcon> = {
  sparkles: Sparkles,
  shield: ShieldCheck,
  bulb: Lightbulb,
  trophy: Trophy,
  users: Users,
  heart: HeartHandshake,
}

export function About() {
  const navigate = useNavigate()

  return (
    <>
      <PageHero
        index="01"
        eyebrow="About us"
        metaTitle="About us"
        title={
          <>
            A community for the{' '}
            <span className="italic text-accent">curious</span>.
          </>
        }
        description="Sci-π is a school-based, academic, and non-partisan organization of Senior High School learners at Agusan National High School who share an interest and passion for Science and Mathematics."
      />

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <Eyebrow index="01.1">Who we are</Eyebrow>
              <div className="mt-6 space-y-5 text-[15px] leading-[1.85] text-muted sm:text-base">
                <p className="text-lg leading-[1.7] text-foreground sm:text-xl">
                  Guided by its Constitution and By-Laws, the organization seeks
                  to promote academic excellence, scientific inquiry, critical
                  thinking, mathematical competence, innovation, leadership,
                  environmental awareness, and social responsibility.
                </p>
                <p>
                  At its heart, Sci-π is about raising awareness and promoting
                  appreciation for science and mathematics — fostering critical
                  thinking, creativity, innovation, and a passion for lifelong
                  learning.
                </p>
                <p>
                  Through meaningful learning experiences, projects, educational
                  activities, and student-led initiatives, Sci-π aims to develop
                  the scientific and mathematical capabilities of learners while
                  encouraging collaboration, creativity, and active participation
                  in the school community.
                </p>
                <p>
                  The organization serves as a platform for learners to explore
                  ideas, strengthen their knowledge, engage in academic pursuits,
                  and contribute to the betterment of their school and society.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
                <ArrowLink to="/objectives">Our goals & objectives</ArrowLink>
                <ArrowLink to="/organization">Meet the officers</ArrowLink>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={100}>
              <div className="space-y-4 lg:sticky lg:top-28">
                <Card
                  variant="secondary"
                  className="rounded-[1.75rem] border border-border p-0 shadow-none"
                >
                  <Card.Content className="gap-0 p-6">
                    <span className="font-mono-ui text-[9px] uppercase text-muted">
                      At a glance
                    </span>
                    <dl className="mt-4 divide-y divide-border/80">
                      {[
                        ['School', site.school],
                        ['Level', 'Senior High School'],
                        ['Type', 'School-based · Academic · Non-partisan'],
                        ['Grades', '11 & 12'],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="flex items-start justify-between gap-4 py-3"
                        >
                          <dt className="font-mono-ui text-[9px] uppercase text-muted">
                            {label}
                          </dt>
                          <dd className="max-w-[15rem] text-right text-[12px] font-medium leading-snug">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-4 flex items-start gap-2 rounded-xl bg-accent-soft px-3 py-2.5 text-[11px] leading-relaxed text-accent-soft-foreground">
                      <MapPin className="mt-0.5 size-3.5 shrink-0" />
                      {site.address}
                    </div>
                  </Card.Content>
                </Card>

                <div className="rounded-[1.5rem] border border-border bg-surface p-5">
                  <span className="font-mono-ui text-[9px] uppercase text-muted">
                    Organization advisers
                  </span>
                  <div className="mt-4 space-y-3">
                    {site.advisers.map((adviser) => (
                      <div key={adviser.name} className="flex items-center gap-3">
                        <Avatar
                          color="accent"
                          variant="soft"
                          className="size-9"
                        >
                          <Avatar.Fallback className="font-mono-ui text-[9px]">
                            {initials(adviser.name)}
                          </Avatar.Fallback>
                        </Avatar>
                        <div>
                          <p className="text-[12px] font-semibold">
                            {adviser.name}
                          </p>
                          <p className="font-mono-ui text-[8.5px] uppercase text-muted">
                            {adviser.role}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="overflow-hidden rounded-[1.5rem] border border-border bg-[#5A0B16]">
                  <img
                    src="/logo.webp"
                    alt="Official Sci-π logo with the stylized π mark and SCI lettering."
                    width={1024}
                    height={1024}
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                  <div className="flex items-center justify-between gap-3 px-5 py-4 text-white">
                    <span className="font-mono-ui text-[8.5px] uppercase text-white/55">
                      Official Sci-π mark
                    </span>
                    <span className="font-mono-ui text-[8.5px] uppercase text-[var(--amber)]">
                      Est. ANHS
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <section className="border-y border-border/80 bg-surface/40 py-20 lg:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              index="01.2"
              eyebrow="Mission & vision"
              title="A clear purpose, a shared direction."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            <Reveal>
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] bg-[var(--band)] p-8 text-white sm:p-10">
                <div className="dot-grid pointer-events-none absolute inset-0 opacity-[0.08]" />
                <div className="relative flex items-center justify-between">
                  <span className="font-mono-ui text-[9px] uppercase text-white/45">
                    Our mission
                  </span>
                  <span className="font-display text-3xl italic text-[var(--accent)]/70">
                    π
                  </span>
                </div>
                <p className="relative mt-12 font-display text-[1.65rem] leading-[1.3] tracking-[-0.02em] sm:text-[1.9rem]">
                  To foster scientific curiosity, mathematical proficiency,
                  critical thinking, and academic excellence among Senior High
                  School learners through collaborative learning, meaningful
                  activities, innovative projects, and educational initiatives.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="flex h-full flex-col justify-between rounded-[1.75rem] border border-border bg-surface p-8 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="font-mono-ui text-[9px] uppercase text-muted">
                    Our vision
                  </span>
                  <Sparkles className="size-5 text-accent" strokeWidth={1.5} />
                </div>
                <p className="mt-12 font-display text-[1.65rem] leading-[1.3] tracking-[-0.02em] sm:text-[1.9rem]">
                  To be a dynamic student organization that inspires learners to
                  become knowledgeable, innovative, and responsible individuals
                  through the pursuit of Science and Mathematics.
                </p>
                <p className="mt-8 font-mono-ui text-[9px] uppercase text-muted">
                  Explore · Discover · Innovate
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <Reveal>
            <SectionHeading
              index="01.3"
              eyebrow="Core values"
              title={
                <>
                  The values behind the{' '}
                  <span className="italic text-accent">work</span>.
                </>
              }
              text="Six commitments that shape how we learn, lead, collaborate, and serve."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => {
              const Icon = valueIcons[value.icon]
              return (
                <Reveal key={value.title} delay={index * 50}>
                  <div className="group flex h-full flex-col rounded-3xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-accent/40">
                    <div className="flex items-start justify-between">
                      <span className="grid size-10 place-items-center rounded-full bg-accent-soft text-accent-soft-foreground">
                        <Icon className="size-[18px]" strokeWidth={1.6} />
                      </span>
                      <span className="font-mono-ui text-[9px] text-muted">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-xl">{value.title}</h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                      {value.text}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </Section>

      <Section className="pb-10 lg:pb-14">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal className="lg:col-span-7">
              <figure className="group">
                <div className="overflow-hidden rounded-[1.75rem] border border-border bg-surface">
                  <img
                    src={galleryPhotos[1].src}
                    alt={galleryPhotos[1].alt}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono-ui text-[9px] uppercase text-muted">
                  <span>{galleryPhotos[1].meta}</span>
                  <span>ANHS</span>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={80}>
              <Eyebrow>The Sci-π community</Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl">
                Different strengths.
                <br />
                <span className="italic text-accent">One</span> organization.
              </h2>
              <p className="mt-5 max-w-md text-[13.5px] leading-relaxed text-muted">
                Senior High School learners from STEM and other strands, united
                by a shared interest in Science and Mathematics — and by the
                belief that curiosity is worth pursuing together.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-10 border-t border-border pt-14 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-8">
              <Eyebrow index="01.4">What comes next</Eyebrow>
              <h2 className="mt-5 font-display text-3xl leading-tight tracking-[-0.03em] sm:text-4xl">
                Learn what we do, and who we do it with.
              </h2>
            </Reveal>
            <Reveal className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end" delay={80}>
              <Button
                className="rounded-full px-5"
                onPress={() => navigate('/activities')}
              >
                Explore activities
                <ArrowRight className="size-4" />
              </Button>
              <Button
                variant="outline"
                className="rounded-full border-border px-5"
                onPress={() => navigate('/organization')}
              >
                Meet the officers
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  )
}
