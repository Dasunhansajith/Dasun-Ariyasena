import { ArrowUpRight, Code2, Download, Mail, Sparkles } from 'lucide-react'
import dasunCutout from '../assets/dasun-cutout.png'
import { Reveal } from './Reveal'
import { TypewriterText } from './TypewriterText'

interface HeroProps {
  ready?: boolean
  onOpenCv: () => void
  onOpenContact: () => void
}

function Crosshair({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 flex h-3.5 w-3.5 items-center justify-center text-zinc-400 ${className}`}
    >
      <span className="absolute h-px w-full bg-zinc-400" />
      <span className="absolute h-full w-px bg-zinc-400" />
    </span>
  )
}

export function Hero({ ready = true, onOpenCv, onOpenContact }: HeroProps) {
  return (
    <section id="top" className="relative overflow-hidden bg-white">
      {/* Subtle architectural hairline grid across the white canvas */}
      <div className="architectural-grid pointer-events-none absolute inset-0 opacity-80" />

      <div className="relative mx-auto max-w-6xl border-x border-zinc-200 bg-white/75 backdrop-blur-[1px]">
        {/* Top architectural meta strip */}
        <div className="relative border-b border-zinc-200 px-6 py-3.5 sm:px-10">
          <Crosshair className="-bottom-[7px] -left-[7px]" />
          <Crosshair className="-bottom-[7px] -right-[7px]" />

          <Reveal variant="fade-down" immediate={ready} wait={!ready} durationMs={550} className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 border border-emerald-200 bg-emerald-50/70 px-3 py-1 text-xs font-medium text-emerald-800">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Open to Opportunities
              </span>
              <span className="hidden h-4 w-px bg-zinc-200 sm:inline-block" />
              <span className="font-mono text-xs text-zinc-600">
                Computer Science Undergraduate <span className="text-zinc-300">|</span> Full-Stack Developer
              </span>
            </div>

            <div className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-400 lg:flex">
              <span>SLIIT // PORTFOLIO</span>
            </div>
          </Reveal>
        </div>

        {/* Main 2-column architectural split */}
        <div className="grid grid-cols-1 divide-y divide-zinc-200 lg:grid-cols-[1.22fr_0.98fr] lg:divide-x lg:divide-y-0">
          {/* Left column: Typography, Line Guides, Bio & CTAs */}
          <div className="relative flex flex-col justify-between px-6 py-10 sm:px-10 sm:py-14">
            <div className="space-y-7">
              {/* Eyebrow with extending horizontal line */}
              <div className="flex items-center gap-3">
                <Reveal variant="fade-up" immediate={ready} wait={!ready} delayMs={60} durationMs={500}>
                  <span className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-500">
                    01 / Identity
                  </span>
                </Reveal>
                <Reveal variant="line-x" immediate={ready} wait={!ready} delayMs={140} durationMs={850} className="h-px flex-1 bg-zinc-200" />
              </div>

              {/* Typewriter animated name */}
              <div className="space-y-3">
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl xl:text-[3.35rem] leading-[1.05]">
                  <TypewriterText text="DASUN ARIYASENA" ready={ready} speedMs={82} startDelayMs={140} />
                </h1>
                <div className={`h-[2px] w-28 bg-zinc-950 ${ready ? 'animate-draw-line' : 'scale-x-0'}`} />
              </div>

              {/* Main Headline */}
              <Reveal variant="clip-up" immediate={ready} wait={!ready} delayMs={240} durationMs={700}>
                <h2 className="max-w-xl text-xl font-semibold leading-snug tracking-tight text-zinc-900 sm:text-2xl">
                  Building Digital Experiences Through{' '}
                  <span className="relative inline-block font-bold text-zinc-950">
                    Code &amp; Innovation.
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0.5 left-0 -z-10 h-2 w-full bg-zinc-200/80"
                    />
                  </span>
                </h2>
              </Reveal>

              {/* Subheading paragraphs with crisp vertical accent line */}
              <Reveal variant="slide-left" immediate={ready} wait={!ready} delayMs={340} durationMs={700}>
                <div className="max-w-xl space-y-3.5 border-l-2 border-zinc-950 pl-4 text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                  <p>
                    I&apos;m <span className="font-medium text-zinc-900">Dasun Ariyasena</span>, a Computer Science undergraduate at{' '}
                    <span className="font-medium text-zinc-900">SLIIT</span> passionate about software engineering, full-stack development, artificial intelligence, and building scalable digital solutions.
                  </p>
                  <p>
                    I enjoy transforming ideas into practical applications through clean code, modern technologies, and creative problem-solving.
                  </p>
                </div>
              </Reveal>

              {/* Focus Pills connected by hairline framing */}
              <Reveal variant="fade-up" immediate={ready} wait={!ready} delayMs={440} durationMs={650}>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <span className="inline-flex items-center gap-1.5 border border-zinc-300 bg-white px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 transition hover:border-zinc-950">
                    <Sparkles className="h-3.5 w-3.5 text-zinc-500" />
                    Software Engineering
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-zinc-300 bg-white px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 transition hover:border-zinc-950">
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />
                    AI &amp; Cloud Computing
                  </span>
                </div>
              </Reveal>
            </div>

            {/* Action Buttons */}
            <Reveal variant="fade-up" immediate={ready} wait={!ready} delayMs={540} durationMs={650} className="mt-9 border-t border-dashed border-zinc-200 pt-7">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
                >
                  Explore My Work
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex items-center gap-2 border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:border-zinc-950 hover:bg-zinc-50 cursor-pointer"
                >
                  <Download className="h-4 w-4 text-zinc-600" />
                  Download CV
                </button>

                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2 border border-zinc-200 bg-zinc-50 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:border-zinc-950 hover:bg-white cursor-pointer"
                >
                  <Mail className="h-4 w-4 text-zinc-600" />
                  Contact Me
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right column: Circular cutout portrait framed by modern architectural rings */}
          <div className="relative flex min-h-[430px] items-center justify-center overflow-hidden bg-white px-6 py-12 sm:min-h-[520px] sm:px-10">
            {/* Architectural SVG line geometry behind the circular portrait */}
            <svg
              aria-hidden="true"
              viewBox="0 0 460 520"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              {/* Subtle vertical & horizontal guide axes */}
              <line x1="230" y1="0" x2="230" y2="520" stroke="#e4e4e7" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="0" y1="260" x2="460" y2="260" stroke="#e4e4e7" strokeWidth="1" strokeDasharray="4 4" />

              {/* Concentric clean geometric rings wrapping the circular avatar */}
              <g style={{ transformOrigin: '230px 260px' }} className="animate-spin-slow">
                <circle cx="230" cy="260" r="188" stroke="#e4e4e7" strokeWidth="1" strokeDasharray="12 6" />
              </g>
              <circle cx="230" cy="260" r="222" stroke="#f4f4f5" strokeWidth="1" />
              <g style={{ transformOrigin: '230px 260px' }} className="animate-spin-reverse-slow">
                <circle cx="230" cy="260" r="168" stroke="#d4d4d8" strokeWidth="1" strokeDasharray="3 5" />
              </g>

              {/* Diagonal architectural accent line */}
              <line x1="40" y1="460" x2="420" y2="60" stroke="#f4f4f5" strokeWidth="1.25" />
            </svg>

            {/* Centered Circular Avatar Stage */}
            <Reveal variant="scale-in" immediate={ready} wait={!ready} delayMs={220} durationMs={800} className="relative z-10 flex flex-col items-center">
              {/* Top Coordinate Header */}
              <div className="mb-5 flex w-64 items-center justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-400 sm:w-72">
                <span>CS // SLIIT</span>
                <span>06.9147° N</span>
              </div>

              {/* Circular Portrait Frame (GitHub-style circular avatar with architectural outer ring) */}
              <div className="relative">
                <div className="rounded-full border border-zinc-200 bg-white p-2.5 shadow-[0_22px_50px_rgba(9,9,11,0.09)]">
                  <div className="relative h-64 w-64 overflow-hidden rounded-full border border-zinc-300 bg-gradient-to-b from-zinc-50 via-white to-zinc-100 sm:h-76 sm:w-76">
                    <img
                      src={dasunCutout}
                      alt="Dasun Ariyasena"
                      className="h-full w-full object-cover object-top scale-[1.06] drop-shadow-[0_12px_20px_rgba(9,9,11,0.1)]"
                    />
                  </div>
                </div>

                {/* Bottom-right circular rim status badge */}
                <div
                  title="Full-Stack Developer & Computer Science Undergraduate"
                  className="absolute right-3 bottom-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-950 shadow-md sm:right-4 sm:bottom-4"
                >
                  <Code2 className="h-4 w-4" strokeWidth={2} />
                </div>

                {/* Floating minimalist info tags */}
                <Reveal
                  variant="slide-left"
                  immediate={ready} wait={!ready}
                  delayMs={480}
                  durationMs={650}
                  className="absolute -left-5 bottom-10 z-30 hidden sm:block"
                >
                  <div className="animate-float-subtle border border-zinc-200 bg-white/95 px-3.5 py-2 shadow-sm backdrop-blur-xs">
                    <div className="flex items-center gap-2.5">
                      <span className="h-6 w-[2px] bg-zinc-950" />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                          Focus
                        </p>
                        <p className="text-xs font-semibold text-zinc-950">
                          Full-Stack &amp; AI
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal
                  variant="slide-right"
                  immediate={ready} wait={!ready}
                  delayMs={560}
                  durationMs={650}
                  className="absolute -right-6 top-8 z-30 hidden sm:block"
                >
                  <div className="border border-zinc-200 bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur-xs">
                    <p className="font-mono text-[11px] font-medium text-zinc-700">
                      SLIIT Undergraduate
                    </p>
                  </div>
                </Reveal>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
