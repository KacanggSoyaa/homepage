// Contact.jsx — the contact section (anchored at #contact).
// Two-column layout: an intro with direct links on the left, and the
// FormSubmit-backed form on the right, both inside one glass card.

import { useState } from 'react'
import { GithubIcon, LinkedinIcon, MailIcon, InstagramIcon } from '../../components/Icons.jsx'
import ScrollReveal from '../../components/ScrollReveal.jsx'

const CONTACT_EMAIL = 'danisnazri9@gmail.com'

const projectTypes = ['Website', 'Mobile app', 'Other']

const fieldClass =
  'w-full border-0 border-b border-ink-200/40 bg-transparent py-3 text-base text-ink-900 outline-none transition-colors placeholder:text-ink-600/45 focus:border-blue dark:border-paper-50/25 dark:text-paper-50 dark:placeholder:text-paper-200/40 dark:focus:border-cyan'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', projectType: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    // Editing after a send clears the success state so the form can be reused.
    if (sent) setSent(false)
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError(null)

    try {
      // shortcut: FormSubmit needs the inbox owner to click one activation
      // email after the first submission; move to a real backend if we outgrow it.
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _replyto: form.email,
          project_type: form.projectType || 'Not specified',
          message: form.message,
          _subject: `Portfolio enquiry from ${form.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || data.success === false || data.success === 'false') {
        throw new Error(data.message || 'Failed to send message. Please try again later.')
      }
      setSent(true)
      setForm({ name: '', email: '', projectType: '', message: '' })
    } catch (err) {
      console.error('Email send failed:', err)
      setError(
        err instanceof TypeError
          ? `Could not reach the mail service. Please email ${CONTACT_EMAIL} directly.`
          : err?.message || 'Failed to send message. Please try again later.',
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="container-page relative z-10 py-16 sm:py-24">
      <ScrollReveal>
        <div className="glass mx-auto w-full max-w-6xl rounded-[2rem] border border-ink-200/15 p-6 dark:border-paper-50/15 sm:p-10 lg:p-12">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
                Let’s begin!
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.2rem)] font-medium leading-[1.12] tracking-[-0.03em]">
                Have an exciting project?
                <span className="mt-1 block">Let’s talk about it!</span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ink-700 dark:text-paper-200/75">
                Outline the idea you’d like to see built. I’ll get back to you as
                soon as I can.
              </p>

              <hr className="mt-7 h-[3px] w-16 rounded-full border-0 bg-gradient-to-r from-blue to-cyan shadow-[0_0_10px_rgba(82,211,229,0.5)]" />

              <div className="mt-7">
                <a
                  href="mailto:danisnazri9@gmail.com"
                  className="break-all font-display text-xl font-medium tracking-tight transition-colors hover:text-blue dark:hover:text-cyan sm:text-2xl"
                >
                  danisnazri9@gmail.com
                </a>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a
                    href="https://github.com/KacanggSoyaa"
                    className="flex items-center gap-2 font-mono text-xs text-ink-700 transition-colors hover:text-blue dark:text-paper-200/70 dark:hover:text-cyan"
                  >
                    <GithubIcon width="16" height="16" /> github
                  </a>
                  <a
                    href="https://www.linkedin.com/in/danisnazri"
                    className="flex items-center gap-2 font-mono text-xs text-ink-700 transition-colors hover:text-blue dark:text-paper-200/70 dark:hover:text-cyan"
                  >
                    <LinkedinIcon width="16" height="16" /> linkedin
                  </a>
                  <a
                    href="https://www.instagram.com/dnazzry_"
                    className="flex items-center gap-2 font-mono text-xs text-ink-700 transition-colors hover:text-blue dark:text-paper-200/70 dark:hover:text-cyan"
                  >
                    <InstagramIcon width="16" height="16" /> instagram
                  </a>
                  <a
                    href="mailto:danisnazri9@gmail.com"
                    className="flex items-center gap-2 font-mono text-xs text-ink-700 transition-colors hover:text-blue dark:text-paper-200/70 dark:hover:text-cyan"
                  >
                    <MailIcon width="16" height="16" /> email
                  </a>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="Email address"
                    value={form.email}
                    onChange={handleChange}
                    className={fieldClass}
                  />
                </div>
              </div>

              <fieldset>
                <legend className="sr-only">How can I help?</legend>
                <p className="text-base text-ink-700 dark:text-paper-200/75" aria-hidden="true">
                  How can I help?
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {projectTypes.map((type) => (
                    <label
                      key={type}
                      className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-cyan/70 focus-within:ring-offset-2 focus-within:ring-offset-transparent ${
                        form.projectType === type
                          ? 'border-cyan bg-cyan text-space-950'
                          : 'border-ink-200/30 text-ink-700 hover:border-cyan dark:border-paper-50/25 dark:text-paper-200/80'
                      }`}
                    >
                      <input
                        type="radio"
                        name="projectType"
                        value={type}
                        checked={form.projectType === type}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      {type}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  required
                  placeholder="Tell me about your ideas."
                  value={form.message}
                  onChange={handleChange}
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={sending || sent}
                className={`w-full rounded-full bg-gradient-to-r from-blue via-cyan to-blue bg-[length:200%_100%] bg-left px-8 py-3.5 text-base font-medium text-white transition-all duration-500 enabled:hover:-translate-y-0.5 enabled:hover:bg-right enabled:hover:shadow-lg enabled:hover:shadow-cyan/25 disabled:cursor-not-allowed ${
                  sending ? 'opacity-70' : ''
                } ${sent ? 'contact-send--sent' : ''}`}
              >
                <span className="inline-flex items-center justify-center gap-2">
                  <span key={sending ? 'sending' : sent ? 'sent' : 'idle'} className="contact-send__label">
                    {sending ? 'Sending…' : sent ? 'Message sent' : 'Send message'}
                  </span>
                  {sent && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="contact-send__check"
                    >
                      <path
                        d="M5 12.5l4.5 4.5L19 7.5"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
              </button>

              {sent && (
                <p className="font-mono text-sm text-cyan">
                  Message sent! I will get back to you soon.
                </p>
              )}

              {error && <p className="font-mono text-sm text-red-500">{error}</p>}
            </form>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
