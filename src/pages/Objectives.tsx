import { Button } from '@heroui/react'
import {
  ArrowRight,
  GraduationCap,
  School,
  Sigma,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import {
  Container,
  Eyebrow,
  PageHero,
  Reveal,
  Section,
  SectionHeading,
} from '../components/ui'
import { objectives } from '../data/site'

const audiences = [
  {
    icon: GraduationCap,
    title: 'Grade 11 learners',
    text: 'Registered members find hands-on activities, peer learning, and a place to begin building their scientific and mathematical confidence.',
    label: 'Members',
  },
  {
    icon: Sigma,
    title: 'Grade 12 & other strands',
    text: 'Grade 12 learners — primarily STEM, and eligible learners from other strands — are encouraged to join activities, projects, and academic engagements.',
    label: 'Participation',
  },
  {
    icon: School,
    title: 'The school community',
    text: 'Through projects, exhibits, and initiatives, Sci-π contributes to a culture of curiosity and learning at Agusan National High School.',
    label: 'Service',
  },
]

export function Objectives() {
  const navigate = useNavigate()

  return (
    <>
      <PageHero
        index="02"
        eyebrow="Goals & objectives"
        metaTitle="Goals & objectives"
        title={
          <>
            What we set out
            <br />
            to <span className="italic text-accent">do</span>.
          </>
        }
        description="Five commitments guide the organization’s programs, projects, and everyday work with learners — from the first experiment to the last competition."
      />

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Eyebrow index="02.1">Our objectives</Eyebrow>
                <h2 className="mt-5 font-display text-4xl leading-[1.04] tracking-[-0.03em] sm:text-5xl">
                  Questions first.
                  <br />
                  Then <span className="italic text-accent">answers</span>.
                </h2>
                <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-muted">
                  These objectives translate our mission into action: who we
                  serve, what we build, and how we help learners grow.
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <span className="font-display text-5xl text-border">05</span>
                  <span className="font-mono-ui text-[9px] uppercase leading-relaxed text-muted">
                    Objectives
                    <br />
                    AY 2026–2027
                  </span>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-8">
              <div className="border-t border-border">
                {objectives.map((objective, index) => (
                  <Reveal key={objective.title} delay={index * 60}>
                    <div className="group grid gap-4 border-b border-border py-8 sm:grid-cols-[4.5rem_1fr] sm:gap-6">
                      <span className="font-display text-4xl leading-none text-border transition-colors duration-300 group-hover:text-accent sm:text-5xl">
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-[1.6rem] leading-tight tracking-[-0.02em] sm:text-[1.85rem]">
                          {objective.title}
                        </h3>
                        <p className="mt-3 max-w-2xl text-[13.5px] leading-[1.8] text-muted sm:text-sm">
                          {objective.text}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <section className="border-y border-border/80 bg-surface/40 py-20 lg:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              index="02.2"
              eyebrow="Who we serve"
              title="Every curious learner has a place."
              text="Sci-π is built for Senior High School learners at different points in their journey — whether they are just starting out or ready to lead."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {audiences.map((audience, index) => (
              <Reveal key={audience.title} delay={index * 70}>
                <div className="flex h-full flex-col rounded-[1.6rem] border border-border bg-surface p-7 transition-colors duration-300 hover:border-accent/40">
                  <div className="flex items-start justify-between">
                    <span className="grid size-11 place-items-center rounded-full bg-accent-soft text-accent-soft-foreground">
                      <audience.icon className="size-5" strokeWidth={1.6} />
                    </span>
                    <span className="font-mono-ui text-[9px] uppercase text-muted">
                      {audience.label}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl leading-tight">
                    {audience.title}
                  </h3>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
                    {audience.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-4 grid gap-6 rounded-[1.6rem] bg-[var(--band)] px-7 py-8 text-white sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
              {[
                ['02', 'Grade levels'],
                ['06', 'Program areas'],
                ['10', 'Executive officers'],
                ['01', 'Shared community'],
              ].map(([value, label]) => (
                <div key={label} className="border-l border-white/15 pl-5">
                  <div className="font-display text-4xl leading-none text-[var(--accent)]">
                    {value}
                  </div>
                  <div className="mt-2 font-mono-ui text-[9px] uppercase text-white/45">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-8">
              <Eyebrow index="02.3">Take part</Eyebrow>
              <h2 className="mt-5 font-display text-3xl leading-tight tracking-[-0.03em] sm:text-4xl">
                The best way to understand Sci-π is to join it.
              </h2>
              <p className="mt-4 max-w-xl text-[13.5px] leading-relaxed text-muted">
                Explore the programs we run, meet the people behind them, or read
                how membership works.
              </p>
            </Reveal>
            <Reveal className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end" delay={80}>
              <Button
                className="rounded-full px-5"
                onPress={() => navigate('/activities')}
              >
                Our activities
                <ArrowRight className="size-4" />
              </Button>
              <Button
                variant="outline"
                className="rounded-full border-border px-5"
                onPress={() => navigate('/organization#membership')}
              >
                Membership
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  )
}
