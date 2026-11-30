import { Accordion, Button, Card } from '@heroui/react'
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  FileText,
  Landmark,
  Scale,
  ShieldCheck,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Container,
  Eyebrow,
  PageHero,
  Reveal,
  Section,
} from '../components/ui'
import { constitutionSections, doc } from '../data/site'

const principles = [
  {
    icon: Landmark,
    title: 'School-based',
    text: 'Rooted in Agusan National High School and guided by the policies and standards of the Department of Education.',
  },
  {
    icon: Scale,
    title: 'Academic',
    text: 'Focused on Science and Mathematics, academic excellence, inquiry, and the development of learners.',
  },
  {
    icon: ShieldCheck,
    title: 'Non-partisan',
    text: 'Committed to inclusivity, equal opportunity, transparency, and accessibility for every qualified learner.',
  },
]

function slugify(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

export function Constitution() {
  const navigate = useNavigate()

  return (
    <>
      <PageHero
        index="05"
        eyebrow="Constitution & governance"
        metaTitle="Constitution & governance"
        title={
          <>
            The principles
            <br />
            that <span className="italic text-accent">guide</span> us.
          </>
        }
        description="The Constitution and By-Laws define Sci-π’s purpose, membership, leadership, responsibilities, and organizational procedures."
      />

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow index="05.1">Preamble</Eyebrow>
                <blockquote className="relative mt-6 overflow-hidden rounded-[1.75rem] bg-[var(--band)] p-8 text-white sm:p-10">
                  <div className="dot-grid pointer-events-none absolute inset-0 opacity-[0.08]" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 -top-10 font-display text-[12rem] leading-none text-white/[0.06]"
                  >
                    “
                  </span>
                  <p className="relative font-display text-[1.35rem] leading-[1.55] tracking-[-0.01em] text-white/90 sm:text-[1.55rem]">
                    We, the bona fide Senior High School learners of Agusan
                    National High School, united by our interests and passions in
                    Science and Mathematics, invoking the guidance of Almighty
                    God and adhering to the policies and standards of the
                    Department of Education, hereby establish and uphold the
                    Constitution and By-Laws of Sci-π.
                  </p>
                  <p className="relative mt-6 text-[12.5px] leading-relaxed text-white/50">
                    Through our collective pursuit of academic excellence,
                    scientific inquiry, innovation, leadership, environmental
                    awareness, and social responsibility, we seek to promote
                    holistic learner development, encourage meaningful learning
                    experiences, and contribute to the betterment of our school
                    and society.
                  </p>
                  <div className="relative mt-7 flex items-center gap-3 border-t border-white/10 pt-5">
                    <span className="font-display text-2xl italic text-[var(--accent)]">
                      π
                    </span>
                    <span className="font-mono-ui text-[9px] uppercase text-white/40">
                      Preamble · Constitution & By-Laws
                    </span>
                  </div>
                </blockquote>
              </Reveal>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {principles.map((principle, index) => (
                  <Reveal key={principle.title} delay={index * 60}>
                    <div className="h-full rounded-2xl border border-border bg-surface p-5">
                      <principle.icon
                        className="size-5 text-accent"
                        strokeWidth={1.6}
                      />
                      <h3 className="mt-4 font-display text-lg">
                        {principle.title}
                      </h3>
                      <p className="mt-2 text-[11.5px] leading-relaxed text-muted">
                        {principle.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal className="mt-14" delay={80}>
                <Eyebrow index="05.2">Key provisions</Eyebrow>
                <h2 className="mt-5 font-display text-3xl leading-tight tracking-[-0.03em] sm:text-4xl">
                  The document, at a glance.
                </h2>
                <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-muted">
                  A summary of the provisions that shape membership, leadership,
                  governance, and participation.
                </p>

                <Accordion
                  variant="surface"
                  className="mt-7"
                  defaultExpandedKeys={['membership']}
                  allowsMultipleExpanded
                >
                  {constitutionSections.map((section) => (
                    <Accordion.Item
                      key={section.title}
                      id={slugify(section.title)}
                    >
                      <Accordion.Heading>
                        <Accordion.Trigger className="text-left text-[15px] font-semibold">
                          {section.title}
                          <Accordion.Indicator className="size-4" />
                        </Accordion.Trigger>
                      </Accordion.Heading>
                      <Accordion.Panel>
                        <Accordion.Body>
                          <ul className="space-y-3">
                            {section.items.map((item) => (
                              <li key={item} className="flex gap-3">
                                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                                <p className="text-[12.5px] leading-relaxed text-muted">
                                  {item}
                                </p>
                              </li>
                            ))}
                          </ul>
                        </Accordion.Body>
                      </Accordion.Panel>
                    </Accordion.Item>
                  ))}
                </Accordion>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={100}>
                <div className="space-y-4 lg:sticky lg:top-28">
                  <Card
                    variant="secondary"
                    className="overflow-hidden rounded-[1.75rem] border border-border p-0 shadow-none"
                  >
                    <Card.Content className="gap-0">
                      <div className="flex items-start justify-between bg-accent-soft p-6 text-accent-soft-foreground">
                        <div>
                          <span className="font-mono-ui text-[9px] uppercase opacity-70">
                            Official document
                          </span>
                          <h3 className="mt-2 font-display text-2xl leading-tight">
                            Constitution &amp; By-Laws
                          </h3>
                          <p className="mt-1 font-mono-ui text-[9px] uppercase opacity-60">
                            AY 2026–2027 · PDF
                          </p>
                        </div>
                        <FileText className="size-8 opacity-60" strokeWidth={1.3} />
                      </div>
                      <div className="p-6">
                        <p className="text-[12.5px] leading-relaxed text-muted">
                          Read the complete document, including the provisions on
                          membership, officer qualifications, governance, and
                          organizational procedures.
                        </p>
                        <div className="mt-5 flex flex-col gap-3">
                          <a
                            href={doc.constitution}
                            download
                            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-accent px-5 text-[12px] font-semibold text-accent-foreground transition-opacity hover:opacity-90"
                          >
                            <Download className="size-4" />
                            Download the PDF
                          </a>
                          <a
                            href={doc.constitution}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-border px-5 text-[12px] font-semibold transition-colors hover:border-accent/50"
                          >
                            Open in browser
                            <ArrowUpRight className="size-4" />
                          </a>
                        </div>
                      </div>
                    </Card.Content>
                  </Card>

                  <div className="rounded-[1.5rem] border border-border bg-surface p-6">
                    <span className="font-mono-ui text-[9px] uppercase text-muted">
                      Our governance
                    </span>
                    <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
                      The organization operates under its Constitution and
                      By-Laws. Its officers, committees, representatives, and
                      advisers work collaboratively to uphold the organization’s
                      objectives and ensure the proper conduct of its affairs.
                    </p>
                    <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
                      <span className="font-display text-2xl text-accent">π</span>
                      <span className="font-mono-ui text-[9px] uppercase text-muted">
                        Sci-π · ANHS
                      </span>
                    </div>
                  </div>

                  <p className="px-1 font-mono-ui text-[8.5px] uppercase leading-[1.9] text-muted">
                    This page summarizes key provisions for quick reference. The
                    official signed Constitution &amp; By-Laws remains the
                    governing document of the organization.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-border pt-16 lg:pt-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono-ui text-[9px] uppercase text-muted">
                Governance & membership
              </p>
              <h2 className="mt-2 font-display text-3xl tracking-[-0.03em]">
                Questions about the document?
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                className="rounded-full px-5"
                onPress={() => navigate('/organization#membership')}
              >
                Membership details
                <ArrowRight className="size-4" />
              </Button>
              <Link
                to="/contact"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-surface px-5 text-[12px] font-semibold transition-colors hover:border-accent/50"
              >
                Contact us
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
