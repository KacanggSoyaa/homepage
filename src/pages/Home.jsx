// Home.jsx — the main landing section rendered on the "/" route.
// Introduces Danis, offers clear paths into the portfolio, and shows a compact
// developer snapshot alongside counts derived from the site's data.
// derived from the data files.
//
// Note: the animated space background (stars, moon, solar system) is rendered
// globally by SpaceBackground in App.jsx, so it does not need to be mounted here.

import { skillGroups } from '../data/skills.js'
import { projects } from '../data/projects.js'
import { certificates } from '../data/certificates.js'
import ScrollReveal from '../components/ScrollReveal.jsx'

// Count how many programming languages are in the "Languages" skill group.
const languageCount = skillGroups.find((g) => g.label === 'Languages')?.items.length ?? 0

// Stats displayed in the row below the hero section.
// Values are dynamically derived from the data files where possible.
const stats = [
  { value: languageCount, label: 'Languages' },
  { value: projects.length, label: 'Projects' },
  { value: certificates.length, label: 'Certificates' },
  { value: 'KL, MY', label: 'Based in' },
]

export default function Home() {
  return (
    <>
      {/* Hero: a direct introduction, with the terminal motif as a supporting detail. */}
      <section id="home" className="container-page pt-20 sm:pt-28 pb-14 sm:pb-20 grid lg:grid-cols-[1.05fr_.95fr] gap-12 lg:gap-16 items-center relative z-10">
        <div>
          <ScrollReveal delay={0}>
            <p className="font-mono text-xs sm:text-sm tracking-[0.18em] uppercase text-amber mb-5">
              <span className="caret mr-2" />
              Software &amp; app developer
            </p>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <h1 className="font-sans text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[0.98] tracking-tight">
              Danis
              <br />
              <span className="text-amber dark:text-glow-amber">Nazri.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={240}>
            <p className="mt-6 max-w-xl text-xl sm:text-2xl text-ink-800 dark:text-paper-50/90 font-medium leading-snug">
              I build useful digital experiences for the web and beyond.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={360}>
            <p className="mt-4 max-w-lg text-ink-700 dark:text-paper-200/70 leading-relaxed">
              I’m an IT student in Kuala Lumpur who enjoys turning ideas into
              thoughtful websites and applications.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={480}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="px-5 py-3 rounded-lg bg-amber text-ink-950 font-mono text-sm font-medium hover:bg-amber-light hover:shadow-lg hover:shadow-amber/20 transition-all"
              >
                Explore my work
              </a>
              <a
                href="#contact"
                className="px-5 py-3 rounded-lg border border-ink-200/30 dark:border-paper-50/15 font-mono text-sm hover:border-amber/60 hover:text-amber transition-colors"
              >
                Get in touch <span aria-hidden="true">↗</span>
              </a>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={300} y={32}>
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-5 rounded-[2rem] bg-amber/10 blur-3xl" />
            <div className="relative glass rounded-2xl border border-ink-200/15 dark:border-paper-50/10 overflow-hidden shadow-2xl shadow-ink-950/10 dark:shadow-black/25">
              <div className="flex items-center gap-2 px-5 py-4 border-b border-ink-200/10 dark:border-paper-50/10">
                <span className="w-2.5 h-2.5 rounded-full bg-ink-400/40 dark:bg-paper-50/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-teal/80" />
                <span className="ml-2 font-mono text-xs text-ink-600 dark:text-paper-200/55">
                  danis@portfolio <span className="text-amber">~/about</span>
                </span>
                <span className="ml-auto font-mono text-[10px] text-teal text-right">
                  open to opportunities
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs text-ink-600 dark:text-paper-200/50">
                  <span className="text-amber">$</span> cat introduction.txt
                </p>
                <p className="mt-4 font-sans text-2xl sm:text-3xl font-semibold leading-tight">
                  Curious by nature.
                  <br />
                  <span className="text-amber">Building by choice.</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-700 dark:text-paper-200/70">
                  Exploring software, web, and app development through projects
                  that make ideas real.
                </p>

                <div className="mt-7 pt-5 border-t border-ink-200/10 dark:border-paper-50/10">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-600 dark:text-paper-200/50">
                    Current toolkit
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['React', 'JavaScript', 'Python', 'Flutter'].map((skill) => (
                      <span
                        key={skill}
                        className="font-mono text-xs px-2.5 py-1.5 rounded-md border border-ink-200/15 dark:border-paper-50/10 text-ink-700 dark:text-paper-200/75 bg-ink-900/[0.03] dark:bg-paper-50/[0.03]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <ScrollReveal delay={700} y={10}>
        <div className="container-page flex items-center gap-3 pb-2">
          <span className="h-px flex-1 bg-ink-200/20 dark:bg-paper-50/10" />
          <a href="#projects" className="group flex items-center gap-2 font-mono text-[11px] text-ink-600 dark:text-paper-200/50 tracking-[0.16em] uppercase hover:text-amber transition-colors">
            Scroll to explore
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </a>
          <span className="h-px flex-1 bg-ink-200/20 dark:bg-paper-50/10" />
        </div>
      </ScrollReveal>

      <section aria-label="Portfolio at a glance" className="container-page py-10 sm:py-14 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8">
        {stats.map((stat, i) => (
          <ScrollReveal key={stat.label} delay={i * 100}>
            <div className="border-l border-amber/50 pl-4">
              <p className="font-sans text-2xl sm:text-3xl font-semibold text-ink-900 dark:text-paper-50">
                {stat.value}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink-600 dark:text-paper-200/55">
                {stat.label}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </section>
    </>
  )
}
