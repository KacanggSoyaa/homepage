// ResumeLink.jsx — shared résumé download action for the hero and About page.
// Drop the file at public/resume.pdf; the download attribute names it nicely.

import Magnetic from './Magnetic.jsx'

export default function ResumeLink() {
  return (
    <Magnetic>
      <a
        href="/resume.pdf"
        download="Resume.pdf"
        className="inline-flex items-center gap-2 rounded-full border border-ink-200/30 px-4 py-2.5
                   text-sm font-medium text-ink-700 transition-colors
                   hover:border-blue/50 hover:text-blue
                   dark:border-paper-50/20 dark:text-paper-200/80
                   dark:hover:border-cyan/50 dark:hover:text-cyan"
      >
        Download résumé
        <span aria-hidden="true">↓</span>
      </a>
    </Magnetic>
  )
}
