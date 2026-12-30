// About.jsx — personal story, background, skills, and selected projects.

import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Magnetic from '../../components/Magnetic.jsx'
import ResumeLink from '../../components/ResumeLink.jsx'
import ScrollReveal from '../../components/ScrollReveal.jsx'
import TiltCard from '../../components/TiltCard.jsx'
import DistrictField from '../../components/DistrictField.jsx'
import { larutMatangSelama, perak } from '../../data/shapes.js'
import photo from '../../components/img/profilePicture.jpg'
import { projects } from '../../data/projects.js'
import { skillGroups } from '../../data/skills.js'

const milestones = [
  {
    period: '3 Aug – 18 Dec 2026',
    title: 'IT Engineer Intern',
    organization: 'Consurv Technic Sdn Bhd',
    description:
      'Building practical experience across programming, networking, and troubleshooting.',
  },
  {
    period: 'Expected early 2027',
    title: 'Diploma in Information Technology',
    organization: 'Politeknik Ungku Omar',
    description:
      'Active in the college IT club, where I am growing my confidence in communication, teamwork, and time management.',
  },
  {
    period: '2023',
    title: 'Sijil Pelajaran Malaysia (SPM)',
    organization: "SMK Dato' Wan Ahmad Rasdi · Perak",
    description: 'Completed my secondary education in 2023.',
  },
]

const projectHighlights = projects.filter(({ slug }) =>
  ['koperasi-cbl-malaysia', 'money-tracker', 'xsoya-music'].includes(slug),
)

// Vertical timeline line whose cyan fill follows the scroll position through
// the milestone list.
function TimelineLine() {
  const fillRef = useRef(null)

  useEffect(() => {
    const node = fillRef.current
    // Measure the untransformed track: the fill's own rect shrinks as it scales.
    const track = node?.parentElement
    if (!node || !track) return
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const update = () => {
      frame = 0
      if (motionPreference.matches) {
        node.style.transform = 'scaleY(1)'
        return
      }
      const rect = track.getBoundingClientRect()
      if (!rect.height) return
      const start = window.innerHeight * 0.8
      const end = window.innerHeight * 0.35
      const progress = Math.min(
        Math.max((start - rect.top) / (rect.height + start - end), 0),
        1,
      )
      node.style.transform = `scaleY(${progress})`
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    motionPreference.addEventListener('change', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motionPreference.removeEventListener('change', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-px">
      <span className="absolute inset-0 bg-ink-200/20 dark:bg-paper-50/10" />
      <span
        ref={fillRef}
        className="absolute inset-0 origin-top bg-gradient-to-b from-cyan to-blue"
        style={{ transform: 'scaleY(0)' }}
      />
    </span>
  )
}

export default function About() {
  return (
    <section className="container-page relative z-10 py-16 sm:py-24">
      {/* Decorative hero backdrop: dot rings around the Perak silhouette. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[min(92vh,46rem)] overflow-hidden"
      >
        <DistrictField shape={perak} />
      </div>
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
            About <span className="px-2 text-ink-600/50 dark:text-paper-50/30">/</span>
            Danis Nazri
          </p>
          <h1 className="mt-6 font-display text-[clamp(3rem,8vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.055em]">
            I learn best by
            <span className="block bg-gradient-to-r from-blue-light via-cyan to-blue bg-clip-text text-transparent">
              building.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-700 dark:text-paper-200/65 sm:text-lg">
            I’m an Information Technology student in Ipoh Perak, building web
            and mobile projects while developing practical skills through study
            and hands-on experience.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Magnetic>
              <Link
                to="/projects"
                viewTransition
                className="inline-flex items-center gap-2 rounded-full bg-blue px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-blue/85 dark:bg-cyan dark:text-space-950 dark:hover:bg-paper-50"
              >
                Explore my projects <span aria-hidden="true">↗</span>
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                to="/#contact"
                className="text-sm text-ink-600 underline decoration-ink-600/30 underline-offset-4 transition-colors hover:text-blue dark:text-paper-200/65 dark:decoration-paper-50/25 dark:hover:text-cyan"
              >
                Get in touch
              </Link>
            </Magnetic>
            <ResumeLink />
          </div>
        </ScrollReveal>

        <div className="mt-16 grid items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14 lg:mt-24">
          <ScrollReveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-ink-200/15 bg-ink-950/5 dark:border-paper-50/10 dark:bg-paper-50/5">
              <img
                src={photo}
                alt="Portrait of Danis Nazri"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-space-950/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <p className="font-display text-2xl font-medium text-white sm:text-3xl">
                  Danis Nazri
                </p>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-paper-50/80">
                  IT student · Ipoh Perak
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100} className="relative">
            <div
              aria-hidden="true"
              className="glass absolute -inset-4 rounded-3xl border border-ink-200/15 dark:border-paper-50/15 sm:-inset-6"
            />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
                01 / A little about me
              </p>
              <h2 className="mt-4 font-display text-3xl font-medium tracking-tight sm:text-4xl">
                Curious about how things work—and how to make them useful.
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-700 dark:text-paper-200/80">
                <p>
                  I enjoy learning through projects, from building websites to
                  exploring mobile app development. Working on each idea gives me
                  a chance to practise new tools and solve problems step by step.
                </p>
                <p>
                  College has helped me become more confident speaking up and
                  working with others. Through the IT club, I’m continuing to
                  develop my teamwork and time-management skills.
                </p>
                <p>
                  Outside tech, I love spending time outdoors—hiking, camping, or
                  taking a walk helps me recharge. I enjoy meeting people, and I
                  also value quiet time to reflect.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <section className="mt-24 sm:mt-32" aria-labelledby="journey-heading">
          <ScrollReveal className="mb-10 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
              02 / My journey
            </p>
            <h2
              id="journey-heading"
              className="mt-4 font-display text-3xl font-medium tracking-tight sm:text-4xl"
            >
              Learning by doing.
            </h2>
            <p className="mt-4 leading-relaxed text-ink-700 dark:text-paper-200/65">
              A few milestones that have shaped what I’m learning and building.
            </p>
          </ScrollReveal>

          <div className="relative ml-1">
            <TimelineLine />
            {milestones.map((milestone) => (
              <ScrollReveal
                key={milestone.title}
                className="relative pb-9 pl-7 last:pb-0 sm:pl-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[6px] top-1.5 size-3 rounded-full border-2 border-cyan bg-paper-50 dark:bg-space-950"
                />
                <div className="grid gap-2 sm:grid-cols-[12rem_1fr] sm:gap-8">
                  <p className="font-mono text-xs uppercase tracking-wide text-ink-600 dark:text-paper-200/45">
                    {milestone.period}
                  </p>
                  <div>
                    <h3 className="font-display text-xl font-medium">
                      {milestone.title}
                    </h3>
                    <p className="mt-1 text-sm text-cyan">
                      {milestone.organization}
                    </p>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-700 dark:text-paper-200/65">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Second field: the district the family is from, given its own band so
            it reads as a destination while scrolling rather than a backdrop. */}
        <section
          className="relative mt-24 flex h-[min(80vh,40rem)] flex-col items-center justify-end pb-6 text-center sm:mt-32 sm:pb-10"
          aria-labelledby="hometown-heading"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <DistrictField shape={larutMatangSelama} centerX={0.5} centerY={0.42} />
          </div>
          <ScrollReveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
              Home ground
            </p>
            <h2
              id="hometown-heading"
              className="mt-3 font-display text-2xl font-medium tracking-tight sm:text-3xl"
            >
              Larut, Matang &amp; Selama
            </h2>
            <p className="mt-2 text-sm text-ink-700 dark:text-paper-200/65">
              Perak, Malaysia
            </p>
          </ScrollReveal>
        </section>

        <section className="mt-24 sm:mt-32" aria-labelledby="skills-heading">
          <ScrollReveal className="mb-10 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
              03 / My toolkit
            </p>
            <h2
              id="skills-heading"
              className="mt-4 font-display text-3xl font-medium tracking-tight sm:text-4xl"
            >
              Tools I’m learning and using.
            </h2>
            <p className="mt-4 leading-relaxed text-ink-700 dark:text-paper-200/65">
              A growing set of languages, frameworks, and tools I use across
              coursework and personal projects.
            </p>
          </ScrollReveal>

          <div className="grid gap-4 md:grid-cols-3">
            {skillGroups.map((group) => (
              <ScrollReveal key={group.label}>
                <TiltCard className="h-full glass rounded-2xl border border-ink-200/15 p-5 dark:border-paper-50/15 sm:p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-600 dark:text-paper-200/65">
                    {group.label}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item, index) => (
                      <li
                        key={item}
                        className="skill-chip rounded-full border border-ink-200/20 px-3 py-1.5 font-mono text-xs text-ink-700 dark:border-paper-50/10 dark:text-paper-200/75"
                        style={{ '--chip-index': index }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="mt-24 sm:mt-32" aria-labelledby="work-heading">
          <ScrollReveal className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
                04 / Learning through making
              </p>
              <h2
                id="work-heading"
                className="mt-4 font-display text-3xl font-medium tracking-tight sm:text-4xl"
              >
                A few things I’ve built.
              </h2>
            </div>
            <Link
              to="/projects"
              viewTransition
              className="text-sm text-ink-600 underline decoration-ink-600/30 underline-offset-4 transition-colors hover:text-blue dark:text-paper-200/65 dark:decoration-paper-50/25 dark:hover:text-cyan"
            >
              View all projects <span aria-hidden="true">↗</span>
            </Link>
          </ScrollReveal>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {projectHighlights.map((project) => (
              <ScrollReveal key={project.id}>
                <Link
                  to={`/projects/${project.slug}`}
                  viewTransition
                  className="group flex h-full flex-col glass rounded-2xl border border-ink-200/15 p-5 transition-colors hover:border-blue/50 dark:border-paper-50/15 dark:hover:border-cyan/40 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-600 dark:text-paper-200/65">
                      {project.category}
                    </p>
                    <span
                      aria-hidden="true"
                      className="flex size-8 shrink-0 items-center justify-center rounded-full border border-ink-200/20 text-ink-700 transition-colors group-hover:border-blue group-hover:text-blue dark:border-paper-50/20 dark:text-paper-50/85 dark:group-hover:border-cyan dark:group-hover:text-cyan"
                    >
                      ↗
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-xl font-medium tracking-tight transition-colors group-hover:text-blue dark:group-hover:text-cyan">
                    {project.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-700 dark:text-paper-200/80">
                    {project.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.stack.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-ink-200/15 px-2.5 py-1 font-mono text-[10px] text-ink-600 dark:border-paper-50/15 dark:text-paper-200/70"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <ScrollReveal className="mt-24 sm:mt-32">
          <div className="rounded-3xl border border-ink-200/15 bg-gradient-to-br from-blue/[0.08] via-cyan/[0.04] to-transparent p-7 dark:border-paper-50/10 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
              What’s next?
            </p>
            <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
                  Have an idea to build?
                </h2>
                <p className="mt-3 max-w-xl leading-relaxed text-ink-700 dark:text-paper-200/65">
                  I’m always happy to talk about projects, technology, and
                  opportunities to learn.
                </p>
              </div>
              <Link
                to="/#contact"
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-ink-200/25 px-5 py-3 text-sm font-medium transition-colors hover:border-blue hover:text-blue dark:border-paper-50/15 dark:hover:border-cyan dark:hover:text-cyan"
              >
                Get in touch <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
