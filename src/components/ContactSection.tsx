import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { buildMailtoUrl, CONTACT_INFO } from '../data/contact'
import { Reveal } from './Reveal'

export function ContactSection() {
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const mailto = buildMailtoUrl({ name, email, subject, message })
    window.location.href = mailto
    setSent(true)
    window.setTimeout(() => {
      setSent(false)
      setName('')
      setEmail('')
      setSubject('')
      setMessage('')
    }, 3500)
  }

  return (
    <section id="contact" className="relative overflow-hidden border-t border-zinc-200 bg-white">
      <div className="architectural-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-6xl border-x border-zinc-200 bg-white/85 backdrop-blur-[1px]">
        {/* Corner crosshairs */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[7px] -left-[7px] z-20 flex h-3.5 w-3.5 items-center justify-center"
        >
          <span className="absolute h-px w-full bg-zinc-400" />
          <span className="absolute h-full w-px bg-zinc-400" />
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[7px] -right-[7px] z-20 flex h-3.5 w-3.5 items-center justify-center"
        >
          <span className="absolute h-px w-full bg-zinc-400" />
          <span className="absolute h-full w-px bg-zinc-400" />
        </span>

        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 bg-white px-6 py-8 sm:flex-row sm:items-end sm:px-10">
          <div className="space-y-2">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-zinc-500">
              <Reveal variant="fade-up" durationMs={500}>
                <span>08 // Contact</span>
              </Reveal>
              <Reveal variant="line-x" delayMs={100} durationMs={750} className="h-px w-12 bg-zinc-300" />
            </div>
            <Reveal variant="clip-up" delayMs={120} durationMs={700}>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                Let&apos;s Connect &amp; Build Together
              </h2>
            </Reveal>
          </div>

          <Reveal variant="slide-right" delayMs={180} durationMs={600}>
            <span className="inline-flex items-center gap-2 border border-emerald-200 bg-emerald-50/70 px-3 py-1.5 font-mono text-xs font-medium text-emerald-800">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to Opportunities
            </span>
          </Reveal>
        </div>

        {/* 2-Column Split: Direct Info & Socials + Email Form */}
        <div className="grid grid-cols-1 divide-y divide-zinc-200 lg:grid-cols-[0.92fr_1.18fr] lg:divide-x lg:divide-y-0">
          {/* Left Column: Direct Details & Links */}
          <Reveal variant="slide-left" delayMs={80} durationMs={700} className="flex flex-col justify-between gap-8 bg-white p-6 sm:p-10">
            <div className="space-y-6">
              <p className="border-l-2 border-zinc-950 pl-4 text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                Whether you have an internship opportunity, software engineering role, freelance project, or technical collaboration in mind, feel free to reach out directly or send a message via the email form.
              </p>

              {/* Direct Contact Rows */}
              <div className="divide-y divide-zinc-200 border border-zinc-200 bg-white">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-zinc-200 bg-zinc-50 text-zinc-950">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="block truncate text-sm font-semibold text-zinc-950 hover:underline"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1.5 border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700 transition hover:border-zinc-950 hover:bg-white hover:text-zinc-950 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3.5 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-zinc-200 bg-zinc-50 text-zinc-950">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                      Phone
                    </p>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="text-sm font-semibold text-zinc-950 hover:underline"
                    >
                      {CONTACT_INFO.phone}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3.5 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-zinc-200 bg-zinc-50 text-zinc-950">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-zinc-950">
                      {CONTACT_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Profiles */}
            <div className="space-y-3 border-t border-dashed border-zinc-200 pt-5">
              <span className="block font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                Developer Profiles
              </span>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border border-zinc-300 bg-white px-4 py-3 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                >
                  <div className="flex items-center gap-2.5">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                    <span className="text-xs font-semibold">LinkedIn Profile</span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={CONTACT_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border border-zinc-300 bg-white px-4 py-3 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                >
                  <div className="flex items-center gap-2.5">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
                    </svg>
                    <span className="text-xs font-semibold">GitHub Profile</span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Interactive Email Form */}
          <Reveal variant="slide-right" delayMs={140} durationMs={700} className="bg-zinc-50/40 p-6 sm:p-10">
            <div className="relative border border-zinc-200 bg-white p-6 shadow-xs sm:p-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-l-2 border-t-2 border-zinc-950"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-px -bottom-px h-3.5 w-3.5 border-r-2 border-b-2 border-zinc-950"
              />

              <div className="mb-6 flex items-center justify-between border-b border-zinc-200 pb-3.5">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                    Direct Message
                  </span>
                  <h3 className="font-display text-lg font-bold text-zinc-950">
                    Send an Email
                  </h3>
                </div>
                <span className="border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[10px] text-zinc-600">
                  mailto // ready
                </span>
              </div>

              {sent ? (
                <div className="space-y-2 border border-emerald-200 bg-emerald-50 p-5 text-center">
                  <p className="text-sm font-semibold text-emerald-900">
                    Email draft opened in your mail client!
                  </p>
                  <p className="font-mono text-xs text-emerald-700">
                    Recipient: {CONTACT_INFO.email}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="section-contact-name"
                        className="block font-mono text-xs text-zinc-600"
                      >
                        Your Name
                      </label>
                      <input
                        id="section-contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 outline-none transition focus:border-zinc-950"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="section-contact-email"
                        className="block font-mono text-xs text-zinc-600"
                      >
                        Your Email
                      </label>
                      <input
                        id="section-contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 outline-none transition focus:border-zinc-950"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="section-contact-subject"
                      className="block font-mono text-xs text-zinc-600"
                    >
                      Subject
                    </label>
                    <input
                      id="section-contact-subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Internship / Software Engineering Opportunity"
                      className="w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 outline-none transition focus:border-zinc-950"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="section-contact-message"
                      className="block font-mono text-xs text-zinc-600"
                    >
                      Message
                    </label>
                    <textarea
                      id="section-contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      className="w-full resize-none border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 outline-none transition focus:border-zinc-950"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 border border-zinc-950 bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Send Email to {CONTACT_INFO.email}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
