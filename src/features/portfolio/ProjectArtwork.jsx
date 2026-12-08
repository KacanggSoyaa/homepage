// ProjectArtwork.jsx — a lightweight typographic cover for project cards.

export default function ProjectArtwork({ project, number, className = '' }) {
  const initials = project.title
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  return (
    <div
      aria-hidden="true"
      className={`project-artwork ${className}`.trim()}
      style={{ '--project-accent': project.accent }}
    >
      <span className="project-artwork__number">
        {String(number).padStart(2, '0')}
      </span>
      <span className="project-artwork__orb" />
      <span className="project-artwork__mark">{initials}</span>
      <span className="project-artwork__caption">{project.category}</span>
      <span className="project-artwork__arrow">↗</span>
    </div>
  )
}
