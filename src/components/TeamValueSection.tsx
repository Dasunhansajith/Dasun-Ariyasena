import { Code2, Rocket, Users, Workflow } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from './Reveal'

const TEAM_STRENGTHS = [
  {
    index: '01',
    title: 'Problem Solving',
    subtitle: 'Analytical Thinking',
    description:
      'Breaking down complex problems into practical software solutions.',
    tags: ['System Breakdown', 'Clean Logic', 'Practical Solutions'],
    icon: Code2,
  },
  {
    index: '02',
    title: 'Team Collaboration',
    subtitle: 'Cross-Functional Synergy',
    description:
      'Working effectively with teams through communication and shared goals.',
    tags: ['Clear Communication', 'Shared Goals', 'Peer Reviews'],
    icon: Users,
  },
  {
    index: '03',
    title: 'Continuous Learning',
    subtitle: 'Growth & Adaptability',
    description:
      'Exploring new technologies and improving technical capabilities.',
    tags: ['Modern Stacks', 'Self-Driven', 'Fast Adaptation'],
    icon: Rocket,
  },
  {
    index: '04',
    title: 'Project Management',
    subtitle: 'Execution & Delivery',
    description:
      'Experience with Agile workflows, Jira, QA, and project coordination.',
    tags: ['Agile', 'Jira', 'QA', 'Coordination'],
    icon: Workflow,
  },
] as const

export function TeamValueSection() {
  const [activeIdx, setActiveIdx] = useState<string>('01')

  return (
    <section id="strengths" className="relative overflow-hidden border-t border-zinc-200 bg-white">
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
                <span>07 // Collaboration &amp; Mindset</span>
              </Reveal>
              <Reveal variant="line-x" delayMs={100} durationMs={750} className="h-px w-12 bg-zinc-300" />
            </div>
            <Reveal variant="clip-up" delayMs={120} durationMs={700}>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                What I Bring to a Team
              </h2>
            </Reveal>
          </div>

          <Reveal variant="slide-right" delayMs={180} durationMs={600}>
            <div className="inline-flex items-center gap-2 border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs text-zinc-600">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-950" />
              <span>04 Core Engineering Strengths</span>
            </div>
          </Reveal>
        </div>

        {/* Seamless 2x2 Architectural Quadrant Grid with Center Crosshair */}
        <div className="relative grid grid-cols-1 divide-y divide-zinc-200 md:grid-cols-2 md:divide-y-0">
          {/* Center divider lines and center crosshair on desktop */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px bg-zinc-200 md:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-px bg-zinc-200 md:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 z-20 hidden h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-300 bg-white md:flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-950" />
          </span>

          {TEAM_STRENGTHS.map((item, idx) => {
            const Icon = item.icon
            const isActive = activeIdx === item.index

            return (
              <Reveal
                key={item.index}
                variant={idx % 2 === 0 ? 'slide-left' : 'slide-right'}
                delayMs={70 + idx * 90}
                durationMs={650}
                className="flex"
              >
                <article
                  onMouseEnter={() => setActiveIdx(item.index)}
                  onClick={() => setActiveIdx(item.index)}
                  className={`group relative flex w-full flex-col justify-between overflow-hidden p-7 transition-colors duration-300 sm:p-10 cursor-default ${
                    isActive ? 'bg-zinc-50/85' : 'bg-white hover:bg-zinc-50/70'
                  }`}
                >
                  {/* Animated top accent line on active/hover */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 left-0 h-[2px] w-full origin-left bg-zinc-950 transition-transform duration-500 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />

                  {/* Subtle corner L-bracket when active */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute right-4 bottom-4 h-4 w-4 border-r-2 border-b-2 transition-opacity duration-300 ${
                      isActive ? 'border-zinc-950 opacity-100' : 'border-zinc-300 opacity-0 group-hover:opacity-100'
                    }`}
                  />

                  {/* Top Row: Monochrome Icon Badge + Subtitle + Watermark Index */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-zinc-950 text-white shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5">
                        <Icon className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      <div>
                        <span className="inline-block border border-zinc-300 bg-zinc-100 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-800">
                          {item.subtitle}
                        </span>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`font-display text-4xl font-extrabold leading-none tracking-tighter transition-colors duration-300 select-none ${
                        isActive ? 'text-zinc-200' : 'text-zinc-100 group-hover:text-zinc-200'
                      }`}
                    >
                      {item.index}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="mt-6 space-y-2.5">
                    <h3 className="font-display text-xl font-bold tracking-tight text-zinc-950">
                      {item.title}
                    </h3>
                    <p className="max-w-md border-l-2 border-zinc-200 pl-3.5 text-sm leading-relaxed text-zinc-600 transition-colors group-hover:border-zinc-950">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Micro-Tags */}
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-dashed border-zinc-200 pt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-zinc-200 bg-white px-2.5 py-1 font-mono text-[11px] text-zinc-700 transition group-hover:border-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
