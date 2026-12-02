// Home.jsx — the typographic introduction and primary paths into the portfolio.

export default function Home() {
  return (
    <section
      id="home"
      className="container-page relative z-10 flex min-h-[min(52rem,calc(100svh-4rem))] items-center justify-center py-24 text-center sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-cyan mb-7">
          Danis Nazri <span className="mx-2 text-paper-50/30">/</span> Kuala Lumpur, Malaysia
        </p>

        <h1 className="font-sans text-[clamp(3.25rem,8.5vw,7.5rem)] font-semibold leading-[0.94] tracking-[-0.065em]">
          <span className="block">Software &amp; App</span>
          <span className="block bg-gradient-to-r from-blue-light via-cyan to-blue bg-clip-text text-transparent">
            Developer
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg sm:text-xl leading-relaxed text-paper-200/75">
          IT student based in Kuala Lumpur, currently building websites and mobile apps.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 font-sans text-sm font-medium text-paper-50 transition-colors hover:text-cyan"
          >
            View selected work
            <span aria-hidden="true" className="text-cyan">↘</span>
          </a>
          <a
            href="#contact"
            className="font-sans text-sm text-paper-200/65 underline decoration-paper-50/25 underline-offset-4 transition-colors hover:text-paper-50 hover:decoration-cyan"
          >
            Contact
          </a>
        </div>
      </div>
    </section>
  )
}
