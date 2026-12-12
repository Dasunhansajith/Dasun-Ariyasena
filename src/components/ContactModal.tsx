import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { buildMailtoUrl, CONTACT_INFO } from '../data/contact'

interface ContactModalProps {
  open: boolean
  onClose: () => void
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  if (!open) return null

  const handleCopy = async () => {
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
    window.location.href = buildMailtoUrl({ name, email, message })
    setSubmitted(true)
    window.setTimeout(() => {
      setSubmitted(false)
      setName('')
      setEmail('')
      setMessage('')
      onClose()
    }, 1600)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/40 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div className="relative w-full max-w-lg border border-zinc-300 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              Get In Touch
            </span>
            <h2 id="contact-modal-title" className="text-lg font-bold text-zinc-950">
              Contact {CONTACT_INFO.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact modal"
            className="flex h-8 w-8 items-center justify-center border border-zinc-200 text-zinc-600 transition hover:border-zinc-950 hover:text-zinc-950 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div className="divide-y divide-zinc-200 border border-zinc-200 bg-zinc-50">
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2.5 text-sm text-zinc-800">
                <Mail className="h-4 w-4 text-zinc-500" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="font-mono text-xs hover:underline"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 border border-zinc-300 bg-white px-2.5 py-1 font-mono text-[11px] text-zinc-700 transition hover:border-zinc-950 hover:text-zinc-950 cursor-pointer"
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
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 font-mono text-[11px] text-zinc-600">
              <a href={CONTACT_INFO.phoneHref} className="inline-flex items-center gap-1.5 hover:text-zinc-950">
                <Phone className="h-3 w-3" />
                {CONTACT_INFO.phone}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3" />
                {CONTACT_INFO.location}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between border border-zinc-200 bg-white px-3 py-2 font-mono text-xs text-zinc-800 transition hover:border-zinc-950 hover:text-zinc-950"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between border border-zinc-200 bg-white px-3 py-2 font-mono text-xs text-zinc-800 transition hover:border-zinc-950 hover:text-zinc-950"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {submitted ? (
            <div className="border border-emerald-200 bg-emerald-50 p-4 text-center text-sm font-medium text-emerald-800">
              Email draft opened for {CONTACT_INFO.email}!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block font-mono text-xs text-zinc-600">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950 outline-none transition focus:border-zinc-950"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block font-mono text-xs text-zinc-600">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950 outline-none transition focus:border-zinc-950"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block font-mono text-xs text-zinc-600">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950 outline-none transition focus:border-zinc-950"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                Send Email
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
