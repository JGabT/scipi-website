import { Avatar, Button, Card, Chip, Tabs } from '@heroui/react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  GraduationCap,
  UsersRound,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Container,
  Eyebrow,
  PageHero,
  Reveal,
  Section,
  SectionHeading,
} from '../components/ui'
import { officers, site } from '../data/site'
import { initials } from '../lib/names'

const memberProvisions = [
  'Qualified student members, including those who may be elected to serve as officers.',
  'Bona fide Senior High School learners of ANHS may apply, subject to the prescribed qualifications and requirements.',
  'Admission and recruitment are conducted openly, transparently, and accessibly.',
  'Members support the planning, implementation, and participation in organizational programs and activities.',
]

const officerQualifications = [
  'A bona fide Senior High School learner of ANHS at the time of application and throughout the term of service.',
  'Responsibility, good moral character, academic competence, and active participation in school or organization activities.',
  'An average grade of at least 90% in both Mathematics and Science subjects.',
  'No pending disciplinary case or record of serious misconduct affecting the integrity of the organization.',
  'Willingness and capacity to serve with dedication, responsibility, and commitment.',
  'Fairness, cooperation, and no conflict of interest in the performance of duties.',
]

function OfficerCard({ name, role }: { name: string; role: string }) {
  return (
    <div className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors duration-300 hover:border-accent/40">
      <Avatar color="accent" variant="soft" className="size-12 shrink-0">
        <Avatar.Fallback className="font-mono-ui text-[11px]">
          {initials(name)}
        </Avatar.Fallback>
      </Avatar>
      <div className="min-w-0">
        <p className="text-[13px] font-semibold leading-snug">{name}</p>
        <p className="mt-1 font-mono-ui text-[8.5px] uppercase text-muted">
          {role}
        </p>
      </div>
    </div>
  )
}

function MemberGrid({ group }: { group: 'Creatives' | 'Grade 12' | 'Grade 11' }) {
  const members = officers.filter((officer) => officer.group === group)
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {members.map((member, index) => (
        <div
          key={member.name}
          className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3.5 transition-colors duration-300 hover:border-accent/40"
        >
          <span className="font-mono-ui text-[9px] text-muted">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="size-px self-stretch bg-border" />
          <p className="text-[12.5px] font-medium leading-snug">{member.name}</p>
        </div>
      ))}
    </div>
  )
}

export function Organization() {
  const navigate = useNavigate()
  const executive = officers.filter((officer) => officer.group === 'Executive')
  const counts = {
    creatives: officers.filter((officer) => officer.group === 'Creatives').length,
    grade12: officers.filter((officer) => officer.group === 'Grade 12').length,
    grade11: officers.filter((officer) => officer.group === 'Grade 11').length,
  }

  return (
    <>
      <PageHero
        index="04"
        eyebrow="Officers & organization"
        metaTitle="Officers & organization"
        title={
          <>
            The people behind
            <br />
            the <span className="italic text-accent">π</span>.
          </>
        }
        description="Meet the student leaders, representatives, committees, and advisers who give Sci-π its energy — and learn how membership and leadership work."
      />

      <Section>
        <Container>
          <Reveal>
            <SectionHeading
              index="04.1"
              eyebrow="General officers"
              title="The executive board."
              text="Ten learners carry the organization’s day-to-day leadership, from the president’s office to the protocol desk."
            />
          </Reveal>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {executive.map((officer, index) => (
              <Reveal key={officer.name} delay={index * 40}>
                <OfficerCard name={officer.name} role={officer.role} />
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-4 lg:grid-cols-2">
            {site.advisers.map((adviser, index) => (
              <Reveal key={adviser.name} delay={index * 60}>
                <div className="flex items-center justify-between gap-5 rounded-[1.5rem] border border-border bg-surface-secondary p-6">
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 place-items-center rounded-full bg-accent-soft text-accent-soft-foreground">
                      <GraduationCap className="size-5" />
                    </span>
                    <div>
                      <p className="font-mono-ui text-[9px] uppercase text-muted">
                        {adviser.role}
                      </p>
                      <p className="mt-1.5 font-display text-xl">
                        {adviser.name}
                      </p>
                    </div>
                  </div>
                  <span className="font-display text-3xl text-border">π</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <section className="border-y border-border/80 bg-surface/40 py-20 lg:py-28">
        <Container>
          <Reveal>
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Eyebrow index="04.2">Committees & representatives</Eyebrow>
                <h2 className="mt-5 font-display text-4xl leading-[1.04] tracking-[-0.03em] sm:text-5xl">
                  Many hands, one
                  <br />
                  <span className="italic text-accent">organization</span>.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[14px] leading-relaxed text-muted">
                  The creatives committee, grade-level representatives, and
                  advisers work alongside the executive board to make programs
                  happen.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-10" delay={80}>
            <Tabs defaultSelectedKey="creatives" variant="secondary">
              <Tabs.ListContainer>
                <Tabs.List aria-label="Organization groups">
                  <Tabs.Tab id="creatives">
                    Creatives Committee
                    <span className="ml-2 font-mono-ui text-[9px] text-muted">
                      0{counts.creatives}
                    </span>
                  </Tabs.Tab>
                  <Tabs.Tab id="grade-12">
                    Grade 12 Representatives
                    <span className="ml-2 font-mono-ui text-[9px] text-muted">
                      {counts.grade12}
                    </span>
                  </Tabs.Tab>
                  <Tabs.Tab id="grade-11">
                    Grade 11 Representatives
                    <span className="ml-2 font-mono-ui text-[9px] text-muted">
                      {counts.grade11}
                    </span>
                  </Tabs.Tab>
                </Tabs.List>
              </Tabs.ListContainer>
              <Tabs.Panel id="creatives" className="pt-8">
                <MemberGrid group="Creatives" />
              </Tabs.Panel>
              <Tabs.Panel id="grade-12" className="pt-8">
                <MemberGrid group="Grade 12" />
              </Tabs.Panel>
              <Tabs.Panel id="grade-11" className="pt-8">
                <MemberGrid group="Grade 11" />
              </Tabs.Panel>
            </Tabs>
          </Reveal>
        </Container>
      </section>

      <Section id="membership">
        <Container>
          <Reveal>
            <SectionHeading
              index="04.3"
              eyebrow="Membership"
              title={
                <>
                  Join the <span className="italic text-accent">curious</span>.
                </>
              }
              text="Sci-π welcomes qualified Senior High School learners of Agusan National High School who are interested in Science and Mathematics and willing to participate in the organization’s activities and initiatives."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-[1.6rem] border border-border bg-surface p-7 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-accent-soft text-accent-soft-foreground">
                    <UsersRound className="size-4" />
                  </span>
                  <div>
                    <p className="font-mono-ui text-[9px] uppercase text-muted">
                      Membership provisions
                    </p>
                    <h3 className="mt-1 font-display text-2xl">
                      Who can join
                    </h3>
                  </div>
                </div>
                <ul className="mt-7 space-y-4">
                  {memberProvisions.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-soft-foreground">
                        <Check className="size-3" strokeWidth={2.4} />
                      </span>
                      <p className="text-[12.5px] leading-relaxed text-muted">
                        {item}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="h-full rounded-[1.6rem] bg-[var(--band)] p-7 text-white sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-white/10 text-[var(--accent)]">
                    <SparkleMark />
                  </span>
                  <div>
                    <p className="font-mono-ui text-[9px] uppercase text-white/40">
                      Leadership
                    </p>
                    <h3 className="mt-1 font-display text-2xl">
                      Officer qualifications
                    </h3>
                  </div>
                </div>
                <ul className="mt-7 space-y-3.5">
                  {officerQualifications.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <p className="text-[12px] leading-relaxed text-white/60">
                        {item}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[1.5rem] border border-border bg-surface px-6 py-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono-ui text-[9px] uppercase text-muted">
                  Questions about joining?
                </p>
                <p className="mt-1.5 font-display text-xl">
                  Talk to the Public Relations Officer.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  className="rounded-full px-5"
                  onPress={() => navigate('/contact')}
                >
                  Contact Sci-π
                  <ArrowRight className="size-4" />
                </Button>
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-5 text-[12px] font-semibold transition-colors hover:border-accent/50"
                >
                  Facebook
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-4 lg:grid-cols-3">
            <Reveal>
              <Card
                variant="secondary"
                className="h-full rounded-[1.5rem] border border-border p-0 shadow-none"
              >
                <Card.Content className="gap-0 p-6">
                  <Chip
                    size="sm"
                    color="accent"
                    variant="soft"
                    className="w-fit font-mono-ui text-[9px] uppercase"
                  >
                    Included
                  </Chip>
                  <h3 className="mt-5 font-display text-xl">
                    Programs for members
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                    Registered members can take part in Science and Mathematics
                    activities, particularly Grade 11 learners.
                  </p>
                </Card.Content>
              </Card>
            </Reveal>
            <Reveal delay={60}>
              <Card
                variant="secondary"
                className="h-full rounded-[1.5rem] border border-border p-0 shadow-none"
              >
                <Card.Content className="gap-0 p-6">
                  <Chip
                    size="sm"
                    color="accent"
                    variant="soft"
                    className="w-fit font-mono-ui text-[9px] uppercase"
                  >
                    Open to
                  </Chip>
                  <h3 className="mt-5 font-display text-xl">
                    Grade 12 & other strands
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                    Grade 12 learners, primarily STEM, and eligible learners from
                    other strands are encouraged to participate.
                  </p>
                </Card.Content>
              </Card>
            </Reveal>
            <Reveal delay={120}>
              <Card
                variant="secondary"
                className="h-full rounded-[1.5rem] border border-border p-0 shadow-none"
              >
                <Card.Content className="gap-0 p-6">
                  <Chip
                    size="sm"
                    color="accent"
                    variant="soft"
                    className="w-fit font-mono-ui text-[9px] uppercase"
                  >
                    Read more
                  </Chip>
                  <h3 className="mt-5 font-display text-xl">
                    Constitution & By-Laws
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                    Membership, officer eligibility, and governance are defined
                    in the organization’s Constitution.
                  </p>
                  <Link
                    to="/constitution"
                    className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold text-accent"
                  >
                    Read the document
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </Card.Content>
              </Card>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  )
}

function SparkleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
      <path
        d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="19" cy="18" r="1.5" fill="currentColor" />
    </svg>
  )
}
