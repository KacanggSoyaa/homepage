// ProjectCard.jsx — displays a single project in the projects grid.
// The first project can be featured; optional project links are rendered only
// when they have a destination.

import { GithubIcon, ExternalLinkIcon } from './Icons.jsx'

export default function ProjectCard({ project, number, featured = false }) {
  return (
    <article
      className={`group relative h-full overflow-hidden rounded-2xl border p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber/10 ${
        featured
          ? 'border-amber/30 bg-gradient-to-br from-amber/[0.09] via-paper-100/70 to-teal/[0.05] dark:from-amber/[0.10] dark:via-space-900/80 dark:to-teal/[0.06]'
          : 'border-ink-200/15 dark:border-paper-50/10 bg-paper-100/55 dark:bg-space-900/55 backdrop-blur-sm hover:border-amber/40'
      }`}
    >
      {featured && (
        <div aria-hidden="true" className="absolute -right-20 -top-28 h-72 w-72 rounded-full border border-amber/10">
          <div className="absolute inset-8 rounded-full border border-teal/10" />
          <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber/70 shadow-[0_0_24px_rgba(232,163,61,0.65)]" />
        </div>
      )}

      <div className={`relative ${featured ? 'sm:grid sm:grid-cols-[1.2fr_.8fr] sm:gap-10' : ''}`}>
        <div className="flex flex-col">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-600 dark:text-paper-200/50">
            <span>{String(number).padStart(2, '0')}</span>
            {featured && <span className="text-amber">Featured project</span>}
          </div>

          <h3 className={`mt-4 font-sans font-semibold tracking-tight ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-700 dark:text-paper-200/70">
            {project.description}
          </p>

          {!featured && (
            <div className="mt-auto pt-6">
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2.5 py-1.5 rounded-md bg-ink-900/[0.04] dark:bg-paper-50/[0.05] text-teal"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className={`mt-6 flex flex-col ${featured ? 'sm:mt-0 sm:justify-center sm:border-l sm:border-ink-200/15 sm:dark:border-paper-50/10 sm:pl-8' : ''}`}>
          {featured && (
            <>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-600 dark:text-paper-200/50">
                Built with
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2.5 py-1.5 rounded-md border border-teal/20 bg-teal/[0.05] text-teal"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </>
          )}

          <div className={`flex flex-wrap items-center gap-3 ${featured ? 'mt-7' : ''}`}>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} on GitHub`}
                className="inline-flex items-center gap-2 rounded-lg border border-ink-200/20 dark:border-paper-50/10 px-3 py-2 font-mono text-xs text-ink-700 dark:text-paper-200/75 hover:border-amber/50 hover:text-amber transition-colors"
              >
                <GithubIcon width="16" height="16" />
                Source
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} release`}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 font-mono text-xs text-amber hover:bg-amber/10 transition-colors"
              >
                View release
                <ExternalLinkIcon />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
