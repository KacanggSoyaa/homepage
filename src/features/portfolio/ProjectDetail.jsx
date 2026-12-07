// ProjectDetail.jsx — an individual project page.

import { Link, useParams } from 'react-router-dom'
import ProjectArtwork from './ProjectArtwork.jsx'
import { projects } from '../../data/projects.js'
import { ExternalLinkIcon, GithubIcon } from '../../components/Icons.jsx'

export default function ProjectDetail() {
  const { slug } = useParams()
  const projectIndex = projects.findIndex((project) => project.slug === slug)
  const project = projects[projectIndex]

  if (!project) {
    return (
      <section className="container-page relative z-10 py-24 sm:py-32">
        <p className="font-mono text-sm text-cyan">Project not found</p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight">
          This project isn’t here.
        </h1>
        <Link
          to="/projects"
          className="mt-8 inline-flex text-sm text-blue transition-colors hover:text-cyan dark:text-cyan"
        >
          ← Back to all projects
        </Link>
      </section>
    )
  }

  const nextProject = projects[(projectIndex + 1) % projects.length]

  return (
    <article className="container-page relative z-10 py-12 sm:py-20">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-600 transition-colors hover:text-blue dark:text-paper-200/55 dark:hover:text-cyan animate-fade-in"
      >
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-0.5">←</span> All projects
      </Link>

      <header className="mb-10 mt-12 max-w-4xl sm:mb-14 sm:mt-16 reveal-stagger">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
          {project.category}
        </p>
        <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,5.75rem)] font-medium leading-[0.98] tracking-[-0.05em] animate-blur-in [animation-delay:100ms]">
          {project.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-700 dark:text-paper-200/70">
          {project.description}
        </p>
      </header>

      <div className="mx-auto max-w-6xl animate-soft-pop [animation-delay:220ms]">
        <ProjectArtwork project={project} number={projectIndex + 1} />
      </div>

      <div className="mt-10 grid gap-10 border-t border-ink-200/20 py-8 dark:border-paper-50/15 sm:grid-cols-[1fr_auto] sm:items-start">
        <div>
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-600 dark:text-paper-200/50">
            Built with
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-ink-200/25 px-3 py-1.5 font-mono text-xs text-ink-700 dark:border-paper-50/15 dark:text-paper-200/75"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 sm:justify-end">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-ink-700 transition-colors hover:text-blue dark:text-paper-200/70 dark:hover:text-cyan"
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
              className="inline-flex items-center gap-2 text-sm text-ink-700 transition-colors hover:text-blue dark:text-paper-200/70 dark:hover:text-cyan"
            >
              Release
              <ExternalLinkIcon />
            </a>
          )}
        </div>
      </div>

      <footer className="mt-8 border-t border-ink-200/20 pt-8 dark:border-paper-50/15">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-600 dark:text-paper-200/50">
          Next project
        </p>
        <Link
          to={`/projects/${nextProject.slug}`}
          className="mt-3 inline-flex items-center gap-3 font-display text-2xl font-medium tracking-tight transition-colors hover:text-blue dark:hover:text-cyan sm:text-3xl"
        >
          {nextProject.title}
          <span aria-hidden="true">↗</span>
        </Link>
      </footer>
    </article>
  )
}
