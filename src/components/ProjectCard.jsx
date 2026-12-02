// ProjectCard.jsx — a project row in the selected-work index.

import { ExternalLinkIcon, GithubIcon } from './Icons.jsx'

export default function ProjectCard({ project, number }) {
  return (
    <article className="grid grid-cols-[2rem_minmax(0,1fr)] sm:grid-cols-[3rem_minmax(0,1fr)_auto] gap-x-4 sm:gap-x-8 gap-y-4 py-7 sm:py-8 border-b border-ink-200/15 dark:border-paper-50/10">
      <span className="font-mono text-xs tabular-nums text-cyan pt-1">
        {String(number).padStart(2, '0')}
      </span>

      <div className="min-w-0">
        <h3 className="font-sans text-xl sm:text-2xl font-medium tracking-tight">
          {project.title}
        </h3>
        <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-ink-700 dark:text-paper-200/65">
          {project.description}
        </p>
        <p className="mt-4 font-mono text-xs text-ink-600 dark:text-paper-200/50">
          {project.stack.join(' · ')}
        </p>
      </div>

      <div className="col-start-2 sm:col-start-3 flex items-center sm:items-start gap-5 sm:gap-4 sm:pt-1">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} source on GitHub`}
            className="inline-flex items-center gap-2 font-sans text-xs text-ink-700 dark:text-paper-200/65 hover:text-blue-light transition-colors"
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
            aria-label={`${project.title} release`}
            className="inline-flex items-center gap-2 font-sans text-xs text-ink-700 dark:text-paper-200/65 hover:text-cyan transition-colors"
          >
            Release
            <ExternalLinkIcon />
          </a>
        )}
      </div>
    </article>
  )
}
