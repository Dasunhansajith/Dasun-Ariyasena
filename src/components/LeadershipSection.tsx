import { Calendar, Check, Expand, Users, X } from 'lucide-react'
import { useState } from 'react'
import fcscPoster from '../assets/fcsc-subcommittee.jpg'
import { Reveal } from './Reveal'

const LEADERSHIP_ACTIVITIES = [
  'Contributing to the organization of student community events and technical activities.',
  'Supporting collaborative initiatives within the Faculty of Computing.',
  'Participated in the AI-Driven UI/UX Workshop powered by Dialog Axiata PLC.',
  'Engaged in technical and professional development activities organized in collaboration with CSSC.',
] as const

const COLLABORATIONS = [
  'SLIIT FCSC',
  'Dialog Axiata PLC',
  'CSSC',
  'AI-Driven UI/UX Workshop',
] as const

export function LeadershipSection() {
  const [lightboxOpen, setLightboxOpen] = useState(false)

  return (
    <section id="leadership" className="border-t border-zinc-200 bg-white">
      <div className="relative mx-auto max-w-6xl border-x border-zinc-200">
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
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 px-6 py-8 sm:flex-row sm:items-end sm:px-10">
          <div className="space-y-2">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-zinc-500">
              <Reveal variant="fade-up" durationMs={500}>
                <span>06 // Leadership &amp; Activities</span>
              </Reveal>
              <Reveal variant="line-x" delayMs={100} durationMs={750} className="h-px w-12 bg-zinc-300" />
            </div>
            <Reveal variant="clip-up" delayMs={120} durationMs={700}>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                Community Leadership &amp; Involvement
              </h2>
            </Reveal>
          </div>

          <Reveal variant="slide-right" delayMs={180} durationMs={600}>
            <div className="inline-flex items-center gap-2 border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs text-zinc-700">
              <Users className="h-3.5 w-3.5 text-zinc-950" />
              <span>FCSC 2026/27</span>
            </div>
          </Reveal>
        </div>

        {/* 2-Column Architectural Split */}
        <div className="grid grid-cols-1 divide-y divide-zinc-200 lg:grid-cols-[1.18fr_0.92fr] lg:divide-x lg:divide-y-0">
          {/* Left Column: Role, Organization & Key Activities */}
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-10">
            <div className="space-y-6">
              <Reveal variant="slide-left" delayMs={80} durationMs={650}>
                <div className="space-y-3 border-l-2 border-zinc-950 pl-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="border border-zinc-950 bg-zinc-950 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
                      Subcommittee Member
                    </span>
                    <span className="inline-flex items-center gap-1.5 border border-emerald-200 bg-emerald-50/70 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-800">
                      <Calendar className="h-3 w-3" />
                      2026 – Present
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl">
                    SLIIT Faculty of Computing Students Community (FCSC)
                  </h3>
                </div>
              </Reveal>

              <Reveal variant="line-x" delayMs={140} durationMs={750} className="h-px w-full bg-zinc-200" />

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-950">
                    Contributions &amp; Activities
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400">
                    04 Highlights
                  </span>
                </div>

                <ul className="divide-y divide-zinc-200 border border-zinc-200 bg-white">
                  {LEADERSHIP_ACTIVITIES.map((activity, idx) => (
                    <li key={activity}>
                      <Reveal variant="fade-up" delayMs={140 + idx * 75} durationMs={600}>
                        <div className="flex items-start gap-3 px-4 py-3.5 text-sm leading-relaxed text-zinc-700">
                          <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center border border-zinc-950 bg-zinc-950 text-white">
                            <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                          </span>
                          <span>{activity}</span>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Collaboration / Initiative Tags */}
            <Reveal variant="fade-up" delayMs={320} durationMs={600}>
              <div className="space-y-2.5 border-t border-dashed border-zinc-200 pt-5">
                <span className="block font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                  Community &amp; Industry Touchpoints
                </span>
                <div className="flex flex-wrap gap-2">
                  {COLLABORATIONS.map((tag) => (
                    <span
                      key={tag}
                      className="border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-800 transition hover:border-zinc-950 hover:bg-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Official FCSC 2026/27 Sub-Committee Announcement */}
          <Reveal variant="scale-in" delayMs={160} durationMs={700} className="flex flex-col justify-between bg-zinc-50/40 p-6 sm:p-10">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-2.5">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-950">
                  Official Appointment
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-600 transition hover:text-zinc-950 cursor-pointer"
                >
                  <Expand className="h-3 w-3" />
                  Expand
                </button>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Expand FCSC 2026/27 Sub-Committee Members announcement"
                className="group relative block w-full overflow-hidden border border-zinc-300 bg-white p-2 text-left shadow-xs transition hover:border-zinc-950 hover:shadow-md cursor-pointer"
              >
                <div className="relative overflow-hidden bg-zinc-100">
                  <img
                    src={fcscPoster}
                    alt="SLIIT Faculty of Computing Student Community 2026/27 Sub-Committee Members featuring Dasun Ariyasena"
                    loading="lazy"
                    className="h-auto w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 border border-zinc-950/80 bg-zinc-950/85 px-2.5 py-1 font-mono text-[10px] text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-3 w-3" />
                    View Full Poster
                  </span>
                </div>
              </button>

              <p className="font-mono text-[11px] leading-relaxed text-zinc-500">
                Faculty of Computing Student Community 2026/27 — Sub-Committee Members (top right: Dasun Ariyasena).
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Full-Resolution Poster Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="SLIIT FCSC 2026/27 Sub-Committee Members"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col border border-zinc-300 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3.5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                  06 // SLIIT FCSC 2026–Present
                </p>
                <h4 className="font-display text-sm font-bold text-zinc-950 sm:text-base">
                  Faculty of Computing Student Community 2026/27 — Sub-Committee Members
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close poster preview"
                className="flex h-8 w-8 items-center justify-center border border-zinc-200 text-zinc-600 transition hover:border-zinc-950 hover:text-zinc-950 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto bg-zinc-100 p-4 sm:p-6">
              <img
                src={fcscPoster}
                alt="SLIIT Faculty of Computing Student Community 2026/27 Sub-Committee Members"
                className="mx-auto max-h-[75vh] w-auto border border-zinc-200 bg-white object-contain shadow-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
