// Projects.jsx — the dedicated visual index of the portfolio projects.

import { projects } from '../../data/projects.js'
import ProjectCard from './ProjectCard.jsx'
import ScrollReveal from '../../components/ScrollReveal.jsx'

export default function Projects() {
  return (
    <section className="container-page relative z-10 py-16 sm:py-24">
      <ScrollReveal as="header" className="mb-12 max-w-3xl sm:mb-16" y={20} blur={6}>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
          Selected work <span className="px-2 text-ink-600/50 dark:text-paper-50/30">/</span>
          {String(projects.length).padStart(2, '0')} projects
        </p>
        <h1 className="mt-6 font-display text-[clamp(3rem,8vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.055em]">
          The work speaks
          <span className="block bg-gradient-to-r from-blue-light via-cyan to-blue bg-clip-text text-transparent">
            for itself.
          </span>
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-700 dark:text-paper-200/65 sm:text-lg">
          A selection of projects across web, mobile, and software development.
        </p>
      </ScrollReveal>

      <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 sm:gap-y-16 lg:gap-x-10">
        {projects.map((project, index) => (
          <ScrollReveal key={project.id} delay={Math.min(index * 70, 280)} y={28}>
            <ProjectCard project={project} number={index + 1} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
