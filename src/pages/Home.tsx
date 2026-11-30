import { Avatar, Button, Card, Chip, cn } from '@heroui/react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Download,
  FlaskConical,
  HeartHandshake,
  Lightbulb,
  MapPin,
  Microscope,
  Phone,
  Presentation,
  Quote,
  Rocket,
  ShieldCheck,
  Sigma,
  Sparkles,
  Trophy,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Orbital } from '../components/Orbital'
import {
  ArrowLink,
  Container,
  Eyebrow,
  Marquee,
  MiniStat,
  Reveal,
  Section,
  SectionHeading,
} from '../components/ui'
import {
  activities,
  galleryPhotos,
  news,
  officers,
  site,
  values,
} from '../data/site'
import { initials } from '../lib/names'

const valueIcons: Record<(typeof values)[number]['icon'], LucideIcon> = {
  sparkles: Sparkles,
  shield: ShieldCheck,
  bulb: Lightbulb,
  trophy: Trophy,
  users: Users,
  heart: HeartHandshake,
}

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

const newsIcons: Record<string, LucideIcon> = {
  Announcement: Sparkles,
  Gallery: Microscope,
}

function LeadershipCard({
  name,
  role,
}: {
  name: string
  role: string
}) {
  return (
    <div className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-3 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.06]">
      <Avatar
        color="accent"
        variant="soft"
        className="size-11 shrink-0 border border-white/15"
      >
        <Avatar.Fallback className="font-mono-ui text-[11px] text-[var(--accent)]">
          {initials(name)}
        </Avatar.Fallback>
      </Avatar>
      <div className="min-w-0">
        <p className="truncate text-[13px] font-semibold text-white">{name}</p>
        <p className="mt-0.5 truncate font-mono-ui text-[9px] uppercase text-white/45">
          {role}
        </p>
      </div>
    </div>
  )
}

export function Home() {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'Sci-π — Science & Mathematics Organization | ANHS'
    const meta = document.querySelector('meta[name="description"]')
    meta?.setAttribute(
      'content',
      'Sci-π is the Science and Mathematics organization of Agusan National High School — a community of Senior High School learners who explore, discover, and innovate.',
    )
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="hero-glow relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40">
        <div className="blueprint pointer-events-none absolute inset-0 opacity-45 [mask-image:linear-gradient(to_bottom,black_10%,transparent_90%)]" />
        <div className="pointer-events-none absolute -right-16 top-20 select-none font-display text-[22rem] leading-none text-foreground/[0.03] sm:text-[32rem] lg:text-[38rem]">
          π
        </div>

        <Container className="relative">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Eyebrow>Agusan National High School · Senior High School</Eyebrow>

              <h1 className="mt-7 max-w-3xl font-display text-[3.5rem] leading-[0.92] tracking-[-0.05em] sm:text-[5.2rem] lg:text-[5.6rem] xl:text-[6.2rem]">
                Where science
                <br />
                meets{' '}
                <span className="relative inline-block italic text-accent">
                  curiosity
                  <svg
                    viewBox="0 0 300 18"
                    aria-hidden="true"
                    className="absolute -bottom-2 left-0 h-3 w-full text-accent/35"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 13C58 4 156 2 298 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                .
              </h1>

              <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-muted sm:text-lg">
                Welcome to <strong className="font-semibold text-foreground">Sci-π</strong>,
                the Science and Mathematics organization of Agusan National High
                School. United by curiosity, we explore ideas, build things that
                matter, and grow as learners together.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  size="lg"
                  onPress={() => navigate('/about')}
                  className="h-12 rounded-full px-6 text-[13px] font-semibold"
                >
                  Explore Sci-π
                  <ArrowRight className="size-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onPress={() => navigate('/activities')}
                  className="h-12 rounded-full border-border bg-surface/50 px-6 text-[13px] font-semibold backdrop-blur"
                >
                  <FlaskConical className="size-4" />
                  Discover our activities
                </Button>
              </div>

              <div className="mt-12 grid max-w-lg grid-cols-3 gap-5">
                <MiniStat value="11–12" label="Grade levels" />
                <MiniStat value="06" label="Core values" />
                <MiniStat value="π" label="A world of ideas" />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative">
                <Orbital className="max-w-[430px] lg:max-w-none" />
                <div className="mt-2 flex items-center justify-between border-t border-border/70 pt-3 font-mono-ui text-[9px] uppercase text-muted sm:text-[9px]">
                  <span>Fig. 01 — The Sci-π orbit</span>
                  <span>ANHS · Butuan City</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Marquee
        items={[
          'Explore',
          'Discover',
          'Innovate',
          'Science',
          'Mathematics',
          'Curiosity',
          'Collaboration',
          'Excellence',
        ]}
      />

      {/* About */}
      <Section>
        <Container>
          <Reveal>
            <SectionHeading
              index="01"
              eyebrow="About the organization"
              title={
                <>
                  A community for the{' '}
                  <span className="italic text-accent">curious</span>.
                </>
              }
              text="Sci-π is a school-based, academic, and non-partisan organization of Senior High School learners who share an interest and passion for Science and Mathematics."
            />
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-7" delay={80}>
              <div className="space-y-5 text-[15px] leading-[1.8] text-muted sm:text-base">
                <p>
                  Guided by our Constitution and By-Laws, we seek to promote
                  academic excellence, scientific inquiry, critical thinking,
                  mathematical competence, innovation, leadership, environmental
                  awareness, and social responsibility.
                </p>
                <p>
                  Through meaningful learning experiences, projects, educational
                  activities, and student-led initiatives, Sci-π develops the
                  scientific and mathematical capabilities of learners while
                  encouraging collaboration, creativity, and active participation
                  in the school community.
                </p>
              </div>
              <div className="mt-8">
                <ArrowLink to="/about">Read our story</ArrowLink>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={160}>
              <Card
                variant="secondary"
                className="rounded-[1.75rem] border border-border p-0 shadow-none"
              >
                <Card.Content className="gap-0 p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-ui text-[9px] uppercase text-muted">
                      At a glance
                    </span>
                    <span className="font-display text-2xl text-accent">π</span>
                  </div>
                  <dl className="mt-5 divide-y divide-border/80">
                    {[
                      ['School', 'Agusan National High School'],
                      ['Level', 'Senior High School'],
                      ['Type', 'School-based · Academic · Non-partisan'],
                      ['Advisers', 'Science & Mathematics'],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="flex items-start justify-between gap-5 py-3.5"
                      >
                        <dt className="font-mono-ui text-[9px] uppercase text-muted">
                          {label}
                        </dt>
                        <dd className="max-w-[16rem] text-right text-[12.5px] font-medium leading-snug">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 flex items-center gap-2 rounded-xl bg-accent-soft px-3 py-2.5 text-[11px] text-accent-soft-foreground">
                    <MapPin className="size-3.5 shrink-0" />
                    A.D. Curato St., Butuan City
                  </div>
                </Card.Content>
              </Card>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Mission / Vision / Values */}
      <section className="border-y border-border/80 bg-surface/40 py-20 lg:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="Mission, vision & values"
              title={
                <>
                  What guides the{' '}
                  <span className="italic text-accent">work</span>.
                </>
              }
              text="A clear purpose, a shared direction, and six values that shape how we learn, lead, and serve."
            />
          </Reveal>

          <div className="mt-14 grid gap-4 lg:grid-cols-12">
            <Reveal className="lg:col-span-7" delay={60}>
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] bg-[var(--band)] p-8 text-white sm:p-10">
                <div className="dot-grid pointer-events-none absolute inset-0 opacity-[0.08]" />
                <div className="relative flex items-center justify-between">
                  <span className="font-mono-ui text-[9px] uppercase text-white/45">
                    Our mission
                  </span>
                  <span className="font-display text-4xl italic text-[var(--accent)]/70">
                    π
                  </span>
                </div>
                <p className="relative mt-16 font-display text-[1.75rem] leading-[1.25] tracking-[-0.02em] sm:text-[2.15rem]">
                  To foster scientific curiosity, mathematical proficiency,
                  critical thinking, and academic excellence among Senior High
                  School learners through collaborative learning, meaningful
                  activities, innovative projects, and educational initiatives.
                </p>
                <div className="relative mt-10 h-px w-16 bg-[var(--accent)]/60" />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={140}>
              <div className="flex h-full flex-col justify-between rounded-[1.75rem] border border-border bg-surface p-8 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="font-mono-ui text-[9px] uppercase text-muted">
                    Our vision
                  </span>
                  <Sparkles className="size-5 text-accent" strokeWidth={1.5} />
                </div>
                <p className="mt-14 font-display text-[1.65rem] leading-[1.3] tracking-[-0.02em] text-foreground sm:text-[1.85rem]">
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

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => {
              const Icon = valueIcons[value.icon]
              return (
                <Reveal key={value.title} delay={80 + index * 50}>
                  <div className="group h-full rounded-3xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-accent/40">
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
      </section>

      {/* Programs */}
      <Section>
        <Container>
          <Reveal>
            <SectionHeading
              index="03"
              eyebrow="Programs & activities"
              title={
                <>
                  Six ways to get{' '}
                  <span className="italic text-accent">curious</span>.
                </>
              }
              text="From experiments to competitions, Sci-π creates room for learners to ask better questions and build better answers."
            />
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((activity, index) => {
              const Icon = activityIcons[activity.icon]
              return (
                <Reveal key={activity.title} delay={index * 60}>
                  <Card
                    variant="secondary"
                    className="group h-full rounded-[1.6rem] border border-border p-0 shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_50px_-30px_rgba(6,60,50,0.35)]"
                  >
                    <Card.Content className="gap-0 p-6">
                      <div className="flex items-start justify-between">
                        <span className="grid size-11 place-items-center rounded-2xl border border-border bg-surface text-accent transition-colors duration-300 group-hover:border-accent/30 group-hover:bg-accent-soft">
                          <Icon className="size-5" strokeWidth={1.6} />
                        </span>
                        <Chip
                          size="sm"
                          color="accent"
                          variant="soft"
                          className="font-mono-ui text-[9px] uppercase"
                        >
                          {activity.tag}
                        </Chip>
                      </div>
                      <h3 className="mt-7 font-display text-[1.4rem] leading-tight tracking-[-0.02em]">
                        {activity.title}
                      </h3>
                      <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted">
                        {activity.text}
                      </p>
                      <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
                        <span className="font-mono-ui text-[9px] uppercase text-muted">
                          0{index + 1} / 06
                        </span>
                        <ArrowUpRight className="size-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                      </div>
                    </Card.Content>
                  </Card>
                </Reveal>
              )
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <ArrowLink to="/activities">See all programs & the gallery</ArrowLink>
            <ArrowLink to="/objectives">Read our goals & objectives</ArrowLink>
          </div>
        </Container>
      </Section>

      {/* Community portrait */}
      <Section className="pb-10 lg:pb-12">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal className="lg:col-span-5">
              <Eyebrow>We are Sci-π</Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl">
                A room full of
                <br />
                <span className="italic text-accent">questions</span>.
              </h2>
              <p className="mt-5 max-w-md text-[13.5px] leading-relaxed text-muted">
                Senior High School learners from STEM and other strands, united
                by a shared interest in Science and Mathematics — and a willingness
                to explore.
              </p>
              <div className="mt-7">
                <ArrowLink to="/activities#gallery">
                  Visit the gallery
                </ArrowLink>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={80}>
              <figure className="group">
                <div className="overflow-hidden rounded-[1.75rem] border border-border bg-surface">
                  <img
                    src={galleryPhotos[0].src}
                    alt={galleryPhotos[0].alt}
                    className="aspect-[16/10] w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono-ui text-[9px] uppercase text-muted">
                  <span>{galleryPhotos[0].meta}</span>
                  <span>Agusan National High School</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* News */}
      <Section>
        <Container>
          <Reveal>
            <SectionHeading
              index="04"
              eyebrow="News & events"
              title="From the organization."
              text="Announcements, milestones, and stories from the Sci-π community. More will be posted here as the year unfolds."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {news.map((item, index) => {
              const Icon = newsIcons[item.tag] ?? Sparkles
              return (
                <Reveal key={item.title} delay={index * 80}>
                  <Card
                    variant={index === 0 ? 'secondary' : 'transparent'}
                    className={cn(
                      'group h-full rounded-[1.6rem] border p-0 shadow-none transition-colors duration-300 hover:border-accent/40',
                      index === 0
                        ? 'border-border bg-surface-secondary'
                        : 'border-border bg-surface',
                    )}
                  >
                    <Card.Content className="gap-0 p-6 sm:p-7">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="grid size-8 place-items-center rounded-full bg-accent-soft text-accent-soft-foreground">
                            <Icon className="size-3.5" />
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
                      <p className="mt-2.5 max-w-xl text-[13px] leading-relaxed text-muted">
                        {item.text}
                      </p>
                      <Link
                        to="/activities#news"
                        className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold text-accent"
                      >
                        Read more
                        <ArrowUpRight className="size-3.5" />
                      </Link>
                    </Card.Content>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* Leadership */}
      <section className="relative overflow-hidden bg-[var(--band)] py-20 text-white lg:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:60px_60px]" />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-5">
              <Eyebrow tone="invert" index="05">
                Officers & organization
              </Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl">
                The people
                <br />
                behind the <span className="italic text-[var(--accent)]">π</span>.
              </h2>
              <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-white/55">
                Meet the learners who lead, organize, and serve the organization
                — from the executive board to the creatives committee, grade
                representatives, and advisers.
              </p>
              <div className="mt-8">
                <Link
                  to="/organization"
                  className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 transition-colors hover:text-white"
                >
                  Meet everyone
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </Reveal>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {officers.slice(0, 4).map((officer, index) => (
                <Reveal key={officer.name} delay={index * 60}>
                  <LeadershipCard name={officer.name} role={officer.role} />
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Constitution */}
      <Section>
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-accent p-8 text-accent-foreground sm:p-12 lg:p-16">
              <div className="dot-grid pointer-events-none absolute inset-0 opacity-[0.12]" />
              <Quote
                aria-hidden="true"
                className="absolute -right-6 -top-8 size-48 text-accent-foreground/10"
                strokeWidth={1}
              />
              <div className="relative grid gap-12 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <Eyebrow tone="invert" index="06">
                    Constitution & governance
                  </Eyebrow>
                  <p className="mt-6 max-w-3xl font-display text-[1.65rem] leading-[1.3] tracking-[-0.02em] sm:text-[2rem] lg:text-[2.35rem]">
                    “We, the bona fide Senior High School learners of Agusan
                    National High School, united by our interests and passions in
                    Science and Mathematics… hereby establish and uphold the
                    Constitution and By-Laws of Sci-π.”
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Button
                      onPress={() => navigate('/constitution')}
                      className="rounded-full bg-[var(--band-strong)] px-5 text-white hover:opacity-90"
                    >
                      Read the Constitution
                      <ArrowRight className="size-4" />
                    </Button>
                    <a
                      href="/docs/sci-pi-constitution-by-laws-2026-2027.pdf"
                      download
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-current/25 px-5 text-[12px] font-semibold transition-colors hover:bg-white/10"
                    >
                      <Download className="size-4" />
                      Download PDF
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-4 lg:text-right">
                  <div className="font-display text-7xl leading-none opacity-30 lg:text-8xl">
                    π
                  </div>
                  <p className="mt-3 font-mono-ui text-[9px] uppercase opacity-50">
                    Preamble · Constitution & By-Laws
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Join / Contact */}
      <Section className="pt-0 lg:pt-0">
        <Container>
          <div className="grid gap-10 border-t border-border pt-16 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-7">
              <Eyebrow index="07">Membership</Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl">
                Curiosity looks good
                <br />
                on <span className="italic text-accent">you</span>.
              </h2>
              <p className="mt-5 max-w-xl text-[14px] leading-relaxed text-muted sm:text-[15px]">
                Sci-π welcomes qualified Senior High School learners who are
                interested in Science and Mathematics and willing to take part in
                the organization’s activities and initiatives. Membership is
                guided by inclusivity, equal opportunity, transparency, and
                accessibility.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  onPress={() => navigate('/organization#membership')}
                  className="rounded-full px-5"
                >
                  See membership details
                  <ArrowRight className="size-4" />
                </Button>
                <Link
                  to="/contact"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-surface px-5 text-[12px] font-semibold transition-colors hover:border-accent/50"
                >
                  Talk to us
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={100}>
              <div className="rounded-[1.6rem] border border-border bg-surface p-6 sm:p-7">
                <span className="font-mono-ui text-[9px] uppercase text-muted">
                  Find us
                </span>
                <p className="mt-4 font-display text-xl leading-snug">
                  Agusan National High School
                </p>
                <p className="mt-1 text-[13px] text-muted">{site.address}</p>
                <div className="mt-5 space-y-3 border-t border-border pt-5 text-[12.5px]">
                  <a
                    href={`tel:${site.pro.tel}`}
                    className="flex items-center gap-3 text-muted transition-colors hover:text-foreground"
                  >
                    <Phone className="size-4 text-accent" />
                    {site.pro.phone}
                  </a>
                  <a
                    href={site.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-muted transition-colors hover:text-foreground"
                  >
                    <ArrowUpRight className="size-4 text-accent" />
                    Sci-π on Facebook
                  </a>
                </div>
                <p className="mt-5 font-mono-ui text-[9px] uppercase leading-relaxed text-muted">
                  Official inquiries · {site.pro.role}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  )
}
