// Projects.jsx — a direct, text-led index of the portfolio projects.

import { projects } from '../data/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'

export default function Projects() {
  return (
    <section id="projects" className="container-page relative z-10 py-24 sm:py-32">
      <header className="mb-10 text-center sm:mb-14">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan mb-4">
          Selected work
        </p>
        <h2 className="font-sans text-3xl sm:text-4xl font-semibold tracking-tight">
          Projects
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink-700 dark:text-paper-200/65">
          Work across web, mobile, and software development.
        </p>
      </header>

      <div className="border-t border-ink-200/20 dark:border-paper-50/15">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} number={index + 1} />
        ))}
      </div>
    </section>
  )
}
