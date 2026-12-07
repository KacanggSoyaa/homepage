// ProjectCard.jsx â€” a visual project tile in the selected-work index.

import { Link } from 'react-router-dom'
import ProjectArtwork from './ProjectArtwork.jsx'

export default function ProjectCard({ project, number }) {
  return (
    <article className="project-card group">
      <Link to={`/projects/${project.slug}`} className="block">
        <ProjectArtwork project={project} number={number} />
        <div className="flex items-start justify-between gap-4 pt-4 transition-transform duration-300 group-hover:translate-x-1">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-600 dark:text-paper-200/50">
              {project.category}
            </p>
            <h2 className="mt-2 font-display text-xl font-medium tracking-tight transition-colors group-hover:text-blue dark:group-hover:text-cyan sm:text-2xl">
              {project.title}
            </h2>
          </div>
          <span
            aria-hidden="true"
            className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border border-ink-200/25 text-lg text-ink-700 transition-all duration-300 group-hover:translate-x-1 group-hover:border-blue group-hover:bg-blue group-hover:text-white dark:border-paper-50/15 dark:text-paper-50 dark:group-hover:border-cyan dark:group-hover:bg-cyan dark:group-hover:text-space-950"
          >
            ↗
          </span>
        </div>
      </Link>
    </article>
  )
}

