import {
  Blocks,
  BrainCircuit,
  CloudCog,
  Eye,
  Layers,
  PenTool,
} from 'lucide-react'
import { Reveal } from './Reveal'

const CORE_INTERESTS = [
  {
    index: '01',
    label: 'Full-Stack Software Development',
    icon: Layers,
  },
  {
    index: '02',
    label: 'Artificial Intelligence & Machine Learning',
    icon: BrainCircuit,
  },
  {
    index: '03',
    label: 'Cloud Computing & DevOps',
    icon: CloudCog,
  },
  {
    index: '04',
    label: 'Microservices Architecture',
    icon: Blocks,
  },
  {
    index: '05',
    label: 'Computer Vision',
    icon: Eye,
  },
  {
    index: '06',
    label: 'UI/UX Design',
    icon: PenTool,
  },
] as const

const TECH_HIGHLIGHTS = [
  'React',
  'Spring Boot',
  '.NET',
  'Microservices',
  'REST APIs',
  'Microsoft Azure',
  'Docker',
  'CI/CD',
] as const

export function AboutSection() {
  return (
    <section id="about" className="border-t border-zinc-200 bg-white">
      <div className="relative mx-auto max-w-6xl border-x border-zinc-200">
        {/* Corner crosshairs on top intersection */}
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

        {/* Section header strip */}
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 px-6 py-8 sm:flex-row sm:items-end sm:px-10">
          <div className="space-y-2">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-zinc-500">
              <Reveal variant="fade-up" durationMs={500}>
                <span>02 // About Me</span>
              </Reveal>
              <Reveal variant="line-x" delayMs={100} durationMs={750} className="h-px w-12 bg-zinc-300" />
            </div>
            <Reveal variant="clip-up" delayMs={120} durationMs={700}>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                A Little About Me
              </h2>
            </Reveal>
          </div>

          <Reveal variant="slide-right" delayMs={180} durationMs={600}>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-950" />
              <span>SLIIT · Computer Science</span>
            </div>
          </Reveal>
        </div>

        {/* 2-column architectural content split */}
        <div className="grid grid-cols-1 divide-y divide-zinc-200 lg:grid-cols-[1.28fr_0.92fr] lg:divide-x lg:divide-y-0">
          {/* Left column: Story & Experience */}
          <div className="space-y-6 px-6 py-8 text-[15px] leading-relaxed text-zinc-600 sm:px-10 sm:py-10">
            <Reveal variant="slide-left" delayMs={80} durationMs={700}>
              <div className="space-y-4 border-l-2 border-zinc-950 pl-4 text-zinc-800">
                <p>
                  I&apos;m a motivated Computer Science undergraduate at the{' '}
                  <span className="font-semibold text-zinc-950">
                    Sri Lanka Institute of Information Technology (SLIIT)
                  </span>
                  , with a strong interest in software engineering, artificial intelligence, and modern application development.
                </p>
                <p className="text-zinc-600">
                  My journey in technology focuses on building practical solutions that combine functionality, performance, and user-friendly design.
                </p>
              </div>
            </Reveal>

            <Reveal variant="line-x" delayMs={150} durationMs={800} className="h-px w-full bg-zinc-200" />

            <Reveal variant="fade-up" delayMs={180} durationMs={650}>
              <p>
                I have hands-on experience developing full-stack applications using{' '}
                <span className="font-medium text-zinc-900">React</span>,{' '}
                <span className="font-medium text-zinc-900">Spring Boot</span>, and{' '}
                <span className="font-medium text-zinc-900">.NET</span> technologies. I have also worked with microservices architecture, REST APIs, database management, authentication systems, and cloud deployment.
              </p>
            </Reveal>

            {/* Featured EXVO experience frame */}
            <Reveal variant="scale-in" delayMs={250} durationMs={700}>
              <div className="relative border border-zinc-200 bg-zinc-50/70 p-5 transition hover:border-zinc-400">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-l-2 border-t-2 border-zinc-950"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-px -bottom-px h-3 w-3 border-r-2 border-b-2 border-zinc-950"
                />

                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-zinc-300 pb-2.5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-950">
                    Key Experience // EXVO
                  </span>
                  <span className="border border-zinc-300 bg-white px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-700">
                    Microsoft Azure
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-zinc-700">
                  One of my key experiences was contributing to{' '}
                  <span className="font-semibold text-zinc-950">EXVO</span>, a team-developed event discovery and ticketing platform deployed on Microsoft Azure. Through this project, I gained practical experience in Agile project management, CI/CD pipelines, Docker, and cloud infrastructure.
                </p>
              </div>
            </Reveal>

            <Reveal variant="fade-up" delayMs={320} durationMs={650}>
              <div className="space-y-3 pt-1">
                <p>
                  Beyond software development, I enjoy exploring AI-powered applications, computer vision, automation, and emerging technologies.
                </p>
                <p className="font-medium text-zinc-800">
                  I believe in continuous learning, collaboration, and using technology to solve real-world problems.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right column: My Core Interests + Technologies */}
          <div className="flex flex-col justify-between bg-white">
            <div>
              <Reveal variant="fade-down" delayMs={80} durationMs={550}>
                <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 sm:px-8">
                  <h3 className="font-display text-base font-bold tracking-tight text-zinc-950">
                    My Core Interests
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                    06 Areas
                  </span>
                </div>
              </Reveal>

              <ul className="divide-y divide-zinc-200">
                {CORE_INTERESTS.map((interest, idx) => {
                  const Icon = interest.icon
                  return (
                    <li key={interest.index}>
                      <Reveal variant="slide-right" delayMs={100 + idx * 75} durationMs={600}>
                        <div className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-zinc-50 sm:px-8">
                          <div className="flex items-center gap-4">
                            <span className="font-mono text-xs text-zinc-400 transition-colors group-hover:text-zinc-950">
                              {interest.index}
                            </span>
                            <span className="h-4 w-px bg-zinc-200" />
                            <span className="text-sm font-medium text-zinc-800 transition-colors group-hover:text-zinc-950">
                              {interest.label}
                            </span>
                          </div>
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-zinc-200 bg-white text-zinc-600 transition group-hover:border-zinc-950 group-hover:bg-zinc-950 group-hover:text-white">
                            <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </span>
                        </div>
                      </Reveal>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Bottom Tech & Tools strip inside right column */}
            <div className="border-t border-zinc-200 bg-zinc-50/50 px-6 py-6 sm:px-8">
              <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                <span>Hands-On Stack</span>
                <Reveal variant="line-x" delayMs={350} durationMs={700} className="h-px flex-1 bg-zinc-200" />
              </div>
              <div className="flex flex-wrap gap-2">
                {TECH_HIGHLIGHTS.map((tech, idx) => (
                  <Reveal key={tech} variant="fade-up" delayMs={360 + idx * 45} durationMs={500}>
                    <span className="inline-block border border-zinc-200 bg-white px-2.5 py-1 font-mono text-[11px] text-zinc-700 transition hover:border-zinc-950 hover:text-zinc-950">
                      {tech}
                    </span>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
