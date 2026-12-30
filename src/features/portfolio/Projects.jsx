// Projects.jsx — the dedicated visual index of the portfolio projects.

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../../data/projects.js'
import ProjectArtwork from './ProjectArtwork.jsx'
import ScrollReveal from '../../components/ScrollReveal.jsx'
import { ExternalLinkIcon, GithubIcon } from '../../components/Icons.jsx'

function RollingCounter({ value }) {
  return (
    <span className="roll">
      {String(value).padStart(2, '0').split('').map((digit, index) => (
        <span key={index} className="roll__window">
          <span className="roll__strip" style={{ transform: `translateY(-${digit}em)` }}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        </span>
      ))}
    </span>
  )
}

export default function Projects() {
  const [active, setActive] = useState(0)
  const itemRefs = useRef([])

  useEffect(() => {
    const nodes = itemRefs.current.filter(Boolean)
    if (!nodes.length || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.index))
        })
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0 },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const current = projects[active]

  return (
    <section className="container-page relative z-10 pb-16 pt-4 sm:pb-24 sm:pt-10">
      <ScrollReveal as="header" className="mx-auto mb-12 max-w-3xl text-center sm:mb-16" y={20} blur={6}>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
          Selected work <span className="px-2 text-ink-600/50 dark:text-paper-50/30">/</span>
          {String(projects.length).padStart(2, '0')} projects
        </p>
        <h1 className="mt-6 font-grotesk text-[clamp(3rem,8vw,6.5rem)] font-bold leading-[0.92] tracking-[-0.04em] dark:[text-shadow:0_0_18px_rgba(255,255,255,0.16),0_0_48px_rgba(140,190,255,0.10)]">
          The work speaks
          <span className="block bg-gradient-to-r from-blue-light via-cyan to-blue bg-clip-text text-transparent dark:[text-shadow:none]">
            for itself.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-ink-700 dark:text-paper-200/65 sm:text-lg">
          A selection of projects across web, mobile, and software development.
        </p>
      </ScrollReveal>

      <div className="lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 xl:gap-16">
        {/* Pinned visual panel. */}
        <div className="hidden lg:block">
          <div className="sticky top-28">
            <Link
              to={`/projects/${current.slug}`}
              viewTransition
              className="group relative block aspect-[1.48]"
              aria-label={`Open ${current.title}`}
            >
              {projects.map((project, index) => (
                <ProjectArtwork
                  key={project.id}
                  project={project}
                  number={index + 1}
                  className={`project-artwork--stack ${index === active ? 'is-active' : ''}`}
                />
              ))}
            </Link>
            <div className="mt-5 flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-600 dark:text-paper-200/55">
              <span>
                <span className="sr-only">
                  {active + 1} of {projects.length}
                </span>
                <span aria-hidden="true" className="text-cyan">
                  <RollingCounter value={active + 1} />
                </span>
                <span aria-hidden="true" className="px-2 text-ink-600/40 dark:text-paper-50/25">/</span>
                <span aria-hidden="true">{String(projects.length).padStart(2, '0')}</span>
              </span>
              <span className="truncate">{current.title}</span>
            </div>
          </div>
        </div>

        {/* Scrolling project list. Each item updates the pinned panel. */}
        <div className="lg:pb-[30vh]">
          {projects.map((project, index) => {
            const isActive = index === active
            return (
              <article
                key={project.id}
                ref={(node) => {
                  itemRefs.current[index] = node
                }}
                data-index={index}
                className={`border-t border-ink-200/20 py-10 transition-opacity duration-500 dark:border-paper-50/10 sm:py-12 ${
                  isActive ? 'lg:opacity-100' : 'lg:opacity-45'
                }`}
              >
                <div className="mb-6 lg:hidden">
                  <Link to={`/projects/${project.slug}`} viewTransition className="block">
                    <ProjectArtwork
                      project={project}
                      number={index + 1}
                      className={isActive ? 'project-artwork--row-active' : ''}
                    />
                  </Link>
                </div>

                <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_10rem] sm:items-start sm:gap-10">
                  <div className="max-w-2xl">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
                      {String(index + 1).padStart(2, '0')} <span className="px-2 text-ink-600/40 dark:text-paper-50/25">/</span> {project.category}
                    </p>
                    <h2 className="mt-4 font-display text-3xl font-medium tracking-tight sm:text-4xl dark:text-paper-50 dark:[text-shadow:0_0_14px_rgba(255,255,255,0.16),0_0_36px_rgba(120,170,255,0.10)]">
                      <Link
                        to={`/projects/${project.slug}`}
                        viewTransition
                        className="transition-colors hover:text-blue dark:hover:text-cyan"
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-700 dark:text-paper-200/80 dark:[text-shadow:0_0_18px_rgba(255,255,255,0.06)]">
                      {project.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-ink-200/20 px-3 py-1.5 font-mono text-[11px] text-ink-600 dark:border-paper-50/12 dark:text-paper-200/65"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                      <Link
                        to={`/projects/${project.slug}`}
                        viewTransition
                        className="group inline-flex items-center gap-2 text-sm font-medium text-ink-900 transition-colors hover:text-blue dark:text-paper-50 dark:hover:text-cyan"
                      >
                        View project
                        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </Link>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-ink-600 transition-colors hover:text-blue dark:text-paper-200/60 dark:hover:text-cyan"
                        >
                          <GithubIcon width="15" height="15" />
                          Source
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-ink-600 transition-colors hover:text-blue dark:text-paper-200/60 dark:hover:text-cyan"
                        >
                          Release
                          <ExternalLinkIcon />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="hidden sm:flex sm:flex-col sm:items-end sm:justify-between sm:self-stretch sm:py-1">
                    <span
                      aria-hidden="true"
                      className={`font-display text-7xl font-medium leading-none tracking-[-0.06em] transition-colors duration-500 ${
                        isActive
                          ? 'text-blue/20 dark:text-cyan/20'
                          : 'text-ink-200/50 dark:text-paper-50/[0.07]'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="mt-8 space-y-2 text-right font-mono text-[10px] uppercase tracking-[0.14em] text-ink-600/60 dark:text-paper-200/40">
                      <p>{project.stack.length} {project.stack.length === 1 ? 'tool' : 'tools'}</p>
                      <p>{project.demo ? 'Live release' : 'Source only'}</p>
                    </div>
                    <Link
                      to={`/projects/${project.slug}`}
                      viewTransition
                      aria-label={`Open ${project.title}`}
                      className={`mt-6 inline-flex size-10 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? 'border-blue bg-blue text-white dark:border-cyan dark:bg-cyan dark:text-space-950'
                          : 'border-ink-200/25 text-ink-700 hover:border-blue hover:text-blue dark:border-paper-50/15 dark:text-paper-50 dark:hover:border-cyan dark:hover:text-cyan'
                      }`}
                    >
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
