// Projects.jsx — the dedicated visual index of the portfolio projects.

import { projects } from '../data/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'

export default function Projects() {
  return (
    <section className="container-page relative z-10 py-16 sm:py-24">
      <header className="mb-12 max-w-3xl sm:mb-16">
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
      </header>

      <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 sm:gap-y-16 lg:gap-x-10">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} number={index + 1} />
        ))}
      </div>
    </section>
  )
}
