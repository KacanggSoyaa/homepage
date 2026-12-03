// CertificateCard.jsx — displays a single certificate in the certificates grid.
// Props: { certificate } — an object with name, issuer, date, and link.

import { AwardIcon, ExternalLinkIcon } from '../../components/Icons.jsx'

export default function CertificateCard({ certificate }) {
  return (
    // Card with border that highlights blue on hover.
    // Uses the `glass` utility (frosted translucent surface) so content stays
    // readable over the animated background in both light and dark modes.
    // Hover lifts the card + adds a soft shadow for a polished, tactile feel.
    <article className="glass border border-ink-200/15 dark:border-paper-50/10 rounded-lg p-6 flex flex-col gap-4 hover:border-blue/50 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-blue/10">
      {/* Amber-tinted award icon in a rounded square */}
      <div className="w-12 h-12 rounded-md flex items-center justify-center bg-blue/10 text-blue">
        <AwardIcon />
      </div>

      {/* Certificate name and issuing organization */}
      <div className="flex-1">
        <h3 className="font-mono text-base font-semibold leading-snug">{certificate.name}</h3>
        <p className="text-sm text-ink-700 dark:text-paper-200/80 mt-1">{certificate.issuer}</p>
      </div>

      {/* Bottom row: date on the left, "view credential" link on the right.
          Separated from the content above by a thin border line. */}
      <div className="flex items-center justify-between pt-2 border-t border-ink-200/10 dark:border-paper-50/10">
        <span className="font-mono text-xs text-ink-600 dark:text-paper-200/60">{certificate.date}</span>
        <a
          href={certificate.link}
          className="font-mono text-xs flex items-center gap-1 text-cyan hover:text-blue transition-colors"
        >
          view credential <ExternalLinkIcon width="13" height="13" />
        </a>
      </div>
    </article>
  )
}
