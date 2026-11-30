import { Button, Card } from '@heroui/react'
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Phone,
  UsersRound,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { FacebookIcon } from '../components/icons'
import {
  Container,
  Eyebrow,
  PageHero,
  Reveal,
  Section,
  SectionHeading,
} from '../components/ui'
import { site } from '../data/site'

const channels = [
  {
    icon: MapPin,
    label: 'Visit',
    title: 'Agusan National High School',
    lines: [site.address],
    action: {
      label: 'Open in Maps',
      href: 'https://maps.google.com/?q=Agusan+National+High+School,+Butuan+City',
    },
  },
  {
    icon: Phone,
    label: 'Call or text',
    title: site.pro.name,
    lines: [site.pro.role, site.pro.phone],
    action: {
      label: 'Call the PRO',
      href: `tel:${site.pro.tel}`,
    },
  },
  {
    icon: FacebookIcon,
    label: 'Follow',
    title: 'Sci-π on Facebook',
    lines: ['Announcements, photos, and updates from the organization.'],
    action: {
      label: 'Visit the page',
      href: site.facebook,
    },
  },
]

export function Contact() {
  const navigate = useNavigate()

  return (
    <>
      <PageHero
        index="06"
        eyebrow="Contact us"
        metaTitle="Contact us"
        title={
          <>
            Say hello.
            <br />
            Stay <span className="italic text-accent">curious</span>.
          </>
        }
        description="Have questions, suggestions, or inquiries about Sci-π? Connect with the organization through our official contact channels."
      />

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow index="06.1">Official channels</Eyebrow>
                <h2 className="mt-5 font-display text-3xl leading-tight tracking-[-0.03em] sm:text-4xl">
                  Where to find us.
                </h2>
                <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-muted">
                  For official inquiries, reach out to the Public Relations
                  Officer or visit us at Agusan National High School.
                </p>
              </Reveal>

              <div className="mt-8 space-y-3">
                {channels.map((channel, index) => (
                  <Reveal key={channel.label} delay={index * 60}>
                    <div className="rounded-[1.4rem] border border-border bg-surface p-5 transition-colors duration-300 hover:border-accent/40">
                      <div className="flex items-start gap-4">
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-soft-foreground">
                          <channel.icon className="size-4" strokeWidth={1.7} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-mono-ui text-[9px] uppercase text-muted">
                            {channel.label}
                          </p>
                          <p className="mt-1.5 font-display text-lg leading-snug">
                            {channel.title}
                          </p>
                          {channel.lines.map((line) => (
                            <p
                              key={line}
                              className="mt-1 text-[12px] leading-relaxed text-muted"
                            >
                              {line}
                            </p>
                          ))}
                          <a
                            href={channel.action.href}
                            target={
                              channel.action.href.startsWith('http')
                                ? '_blank'
                                : undefined
                            }
                            rel={
                              channel.action.href.startsWith('http')
                                ? 'noreferrer'
                                : undefined
                            }
                            className="mt-3 inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-accent"
                          >
                            {channel.action.label}
                            <ArrowUpRight className="size-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal className="lg:col-span-7" delay={100}>
              <div className="overflow-hidden rounded-[1.75rem] border border-border bg-surface-secondary">
                <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-5">
                  <div>
                    <p className="font-mono-ui text-[9px] uppercase text-muted">
                      Find us
                    </p>
                    <p className="mt-1 font-display text-xl">
                      Butuan City, Philippines
                    </p>
                  </div>
                  <MapPin className="size-5 text-accent" />
                </div>
                <div className="relative aspect-[4/3] w-full bg-surface-secondary sm:aspect-[16/11]">
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="text-center">
                      <MapPin className="mx-auto size-6 text-accent" />
                      <p className="mt-2 font-mono-ui text-[9px] uppercase text-muted">
                        Loading map…
                      </p>
                    </div>
                  </div>
                  <iframe
                    title="Map showing Agusan National High School in Butuan City"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=125.5352%2C8.9394%2C125.5492%2C8.9493&layer=mapnik&marker=8.9443662%2C125.5422398"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 z-10 size-full grayscale-[0.25] contrast-[1.02] dark:grayscale-[0.55] dark:invert-[0.9] dark:hue-rotate-180"
                  />
                </div>
                <div className="flex flex-col gap-2 border-t border-border px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[11px] text-muted">{site.address}</p>
                  <a
                    href="https://maps.google.com/?q=Agusan+National+High+School,+Butuan+City"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-accent"
                  >
                    Get directions
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <section className="border-y border-border/80 bg-surface/40 py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              index="06.2"
              eyebrow="Before you reach out"
              title="A few helpful shortcuts."
              text="Depending on what you need, one of these pages may already have the answer."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: UsersRound,
                title: 'Membership',
                text: 'Learn who can join, what membership includes, and the qualifications for officers.',
                to: '/organization#membership',
                label: 'Membership details',
              },
              {
                icon: MessageCircle,
                title: 'Programs & activities',
                text: 'See the six program areas and the growing gallery of organization moments.',
                to: '/activities',
                label: 'Explore activities',
              },
              {
                icon: MapPin,
                title: 'Constitution',
                text: 'Read a summary of the organization’s governance or download the full document.',
                to: '/constitution',
                label: 'Read the Constitution',
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <Card
                  variant="secondary"
                  className="h-full rounded-[1.5rem] border border-border p-0 shadow-none transition-colors duration-300 hover:border-accent/40"
                >
                  <Card.Content className="gap-0 p-6">
                    <span className="grid size-10 place-items-center rounded-full bg-accent-soft text-accent-soft-foreground">
                      <item.icon className="size-4" strokeWidth={1.7} />
                    </span>
                    <h3 className="mt-6 font-display text-xl">{item.title}</h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                      {item.text}
                    </p>
                    <Link
                      to={item.to}
                      className="mt-5 inline-flex items-center gap-2 text-[10.5px] font-semibold text-accent"
                    >
                      {item.label}
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </Card.Content>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.9rem] bg-[var(--band)] p-8 text-white sm:p-12">
              <div className="dot-grid pointer-events-none absolute inset-0 opacity-[0.08]" />
              <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <Eyebrow tone="invert">Inquiries</Eyebrow>
                  <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.03em] sm:text-4xl">
                    Have a question for Sci-π?
                  </h2>
                  <p className="mt-3 text-[13px] leading-relaxed text-white/55">
                    Reach out to our Public Relations Officer,{' '}
                    <span className="text-white/80">{site.pro.name}</span>, at{' '}
                    <a
                      href={`tel:${site.pro.tel}`}
                      className="text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4"
                    >
                      {site.pro.phone}
                    </a>
                    .
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`tel:${site.pro.tel}`}
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-[12px] font-semibold text-[var(--accent-foreground)]"
                  >
                    <Phone className="size-4" />
                    Call or text
                  </a>
                  <Button
                    variant="outline"
                    className="rounded-full border-white/20 bg-transparent px-5 text-white hover:bg-white/10"
                    onPress={() => navigate('/organization#membership')}
                  >
                    Join Sci-π
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  )
}
