import { Printer, X } from 'lucide-react'
import { CONTACT_INFO } from '../data/contact'

interface CvModalProps {
  open: boolean
  onClose: () => void
}

export function CvModal({ open, onClose }: CvModalProps) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/40 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-zinc-300 bg-white shadow-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-zinc-200 bg-white px-6 py-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              Curriculum Vitae // Preview
            </span>
            <h2 id="cv-modal-title" className="text-lg font-bold text-zinc-950">
              DASUN ARIYASENA
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 border border-zinc-950 bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-800 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV modal"
              className="flex h-8 w-8 items-center justify-center border border-zinc-200 text-zinc-600 transition hover:border-zinc-950 hover:text-zinc-950 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-6 p-6 text-sm text-zinc-700">
          <div className="border-l-2 border-zinc-950 pl-4 space-y-1">
            <p className="font-semibold text-zinc-950">
              Computer Science Undergraduate | Full-Stack Developer
            </p>
            <p className="font-mono text-xs text-zinc-500">
              Sri Lanka Institute of Information Technology (SLIIT) · Open to Opportunities
            </p>
            <p className="font-mono text-[11px] text-zinc-500">
              {CONTACT_INFO.email} · {CONTACT_INFO.phone} · {CONTACT_INFO.location}
            </p>
          </div>

          <div className="space-y-2 border-t border-zinc-200 pt-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Profile
            </h3>
            <p className="leading-relaxed">
              Computer Science undergraduate at SLIIT with hands-on experience developing full-stack applications using React, Spring Boot, and .NET technologies, microservices architecture, REST APIs, and cloud deployment. Contributed to EXVO, an event discovery and ticketing platform deployed on Microsoft Azure with CI/CD pipelines and Docker.
            </p>
          </div>

          <div className="grid gap-4 border-t border-zinc-200 pt-4 sm:grid-cols-2">
            <div className="border border-zinc-200 p-4 space-y-2">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Core Interests &amp; Stack
              </h4>
              <ul className="space-y-1 text-zinc-800">
                <li>• Full-Stack (React, Spring Boot, .NET)</li>
                <li>• AI, Machine Learning &amp; Computer Vision</li>
                <li>• Cloud Computing, DevOps &amp; Azure</li>
                <li>• Microservices &amp; UI/UX Design</li>
              </ul>
            </div>
            <div className="border border-zinc-200 p-4 space-y-2">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Education
              </h4>
              <p className="font-semibold text-zinc-950">BSc (Hons) in Computer Science</p>
              <p className="text-xs text-zinc-600">
                Sri Lanka Institute of Information Technology (SLIIT)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
