// Projects.jsx — the projects section (anchored at #projects).
// Keeps the complete selection visible so visitors can compare projects
// without navigating a carousel.

import { projects } from '../data/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'

export default function Projects() {
  return (
    <section id="projects" className="container-page py-20 sm:py-28">
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10 sm:mb-12">
          <div>
            <p className="prompt font-mono text-sm text-amber mb-3 dark:text-amber">selected work</p>
            <h2 className="font-sans text-3xl sm:text-4xl font-semibold tracking-tight">
              Ideas, made tangible.
            </h2>
            <p className="mt-3 text-ink-700 dark:text-paper-200/70 max-w-xl leading-relaxed">
              A collection of things I’ve built while learning, experimenting,
              and solving practical problems.
            </p>
          </div>
          <span className="font-mono text-xs text-ink-600 dark:text-paper-200/50 shrink-0">
            {String(projects.length).padStart(2, '0')} projects
          </span>
        </div>
      </ScrollReveal>

      <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
        {projects.map((project, i) => (
          <ScrollReveal
            key={project.id}
            delay={(i % 2) * 100}
            className={i === 0 ? 'sm:col-span-2' : ''}
          >
            <ProjectCard project={project} number={i + 1} featured={i === 0} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
