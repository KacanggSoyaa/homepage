// Home.jsx — the typographic introduction and primary paths into the portfolio.

import { Link } from 'react-router-dom'
import Magnetic from '../../components/Magnetic.jsx'
import ResumeLink from '../../components/ResumeLink.jsx'
import HonorsBadge from './HonorsBadge.jsx'

export default function Home() {
  return (
    <section
      id="home"
      className="container-page relative z-10 flex min-h-[min(52rem,calc(100svh-4rem))] items-center py-24 sm:py-28"
    >
      <div className="max-w-6xl translate-y-[calc(16vh_-_46px)] reveal-stagger">
        <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-cyan mb-7">
          Danis Nazri <span className="mx-2 text-paper-50/30">/</span> Kuala Lumpur, Malaysia
        </p>

        <h1 className="hero-title font-display text-[clamp(2.2rem,6.06vw,4.75rem)] font-medium leading-[1.05] tracking-[-0.027em]">
          <span className="block">
            <span className="hero-word" style={{ '--word-delay': '160ms' }}>
              <span className="hero-word__inner">Software</span>
            </span>{' '}
            <span className="hero-word" style={{ '--word-delay': '250ms' }}>
              <span className="hero-word__inner">&amp;</span>
            </span>{' '}
            <span className="hero-word" style={{ '--word-delay': '340ms' }}>
              <span className="hero-word__inner">App</span>
            </span>
          </span>
          <span className="hero-word" style={{ '--word-delay': '480ms' }}>
            <span className="hero-word__inner">
              <span className="hero-gradient bg-gradient-to-r from-blue-light via-cyan to-blue bg-clip-text text-[clamp(1.75rem,3.2vw,2.5rem)] font-light leading-[1.05] tracking-[-0.025em] text-transparent">
                Developer
              </span>
            </span>
          </span>
        </h1>

        <div className="mt-5 flex flex-col gap-4">
          <p className="max-w-md font-display text-base leading-[1.65] text-paper-200/75 sm:text-[17px] md:max-w-sm lg:max-w-md">
            IT student based in Kuala Lumpur, currently building websites and mobile apps.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Magnetic>
              <Link
                to="/projects"
                viewTransition
                className="group inline-flex items-center gap-2 font-sans text-sm font-medium text-paper-50 transition-colors hover:text-cyan"
              >
                View selected work
                <span aria-hidden="true" className="text-cyan transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="font-sans text-sm text-paper-200/65 underline decoration-paper-50/25 underline-offset-4 transition-colors hover:text-paper-50 hover:decoration-cyan"
              >
                Contact
              </a>
            </Magnetic>
            <ResumeLink />
          </div>
        </div>
      </div>

      <div className="animate-fade-in [animation-delay:700ms]">
        <HonorsBadge />
      </div>
    </section>
  )
}
