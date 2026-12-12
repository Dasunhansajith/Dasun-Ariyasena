import {
  ArrowUpRight,
  Check,
  Expand,
  FileCode2,
  FileText,
  Folder,
  FolderOpen,
  Globe,
  Image as ImageIcon,
  Users,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { PROJECTS, type ProjectItem } from '../data/projects'
import { resolveTechKey } from '../data/skills'
import { Reveal } from './Reveal'

export function FeaturedProjectsSection() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id)
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(null)

  const activeProject: ProjectItem =
    PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0]

  return (
    <section id="projects" className="border-t border-zinc-200 bg-white">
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
                <span>04 // Featured Projects</span>
              </Reveal>
              <Reveal variant="line-x" delayMs={100} durationMs={750} className="h-px w-12 bg-zinc-300" />
            </div>
            <Reveal variant="clip-up" delayMs={120} durationMs={700}>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                Project Archive &amp; Case Files
              </h2>
            </Reveal>
          </div>

          <Reveal variant="slide-right" delayMs={180} durationMs={600}>
            <div className="inline-flex items-center gap-2 border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs text-zinc-600">
              <FolderOpen className="h-3.5 w-3.5 text-zinc-950" />
              <span>Select a folder to inspect files</span>
            </div>
          </Reveal>
        </div>

        {/* Folder Shelf: 3 Interactive Architectural Folders */}
        <div className="grid grid-cols-1 gap-6 px-6 py-9 md:grid-cols-3 sm:px-10">
          {PROJECTS.map((project, idx) => {
            const isOpen = project.id === activeProject.id

            return (
              <Reveal
                key={project.id}
                variant="fade-up"
                delayMs={80 + idx * 120}
                durationMs={650}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(project.id)}
                  aria-expanded={isOpen}
                  className="group relative flex w-full flex-col pt-5 text-left focus:outline-none cursor-pointer"
                >
                  {/* Back folder tab */}
                  <div
                    className={`relative z-10 inline-flex w-44 items-center gap-2 rounded-t-lg border-t border-x px-3.5 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                      isOpen
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-300 bg-zinc-100 text-zinc-700 group-hover:border-zinc-950 group-hover:text-zinc-950'
                    }`}
                  >
                    {isOpen ? (
                      <FolderOpen className="h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <Folder className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span className="truncate">{project.folderName}</span>
                  </div>

                  {/* Peeking paper documents inside the folder */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-2 right-5 left-5 z-0 h-10 rounded-t-md border border-zinc-200 bg-zinc-50 px-3 pt-1.5 transition-transform duration-300 ${
                      isOpen
                        ? '-translate-y-2.5 border-zinc-300 bg-white'
                        : 'group-hover:-translate-y-2'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[9px] text-zinc-400">
                      <span>{project.previewImage ? 'preview.jpg' : 'README.md'}</span>
                      <span>{project.technologies.length} deps</span>
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-3.5 right-3 left-3 z-0 h-10 rounded-t-md border border-zinc-200 bg-white transition-transform duration-300 ${
                      isOpen ? '-translate-y-1.5' : 'group-hover:-translate-y-1'
                    }`}
                  />

                  {/* Front Folder Cover */}
                  <div
                    className={`relative z-20 flex min-h-[188px] w-full flex-col justify-between rounded-b-xl rounded-tr-xl border p-5 transition-all duration-300 ${
                      isOpen
                        ? 'border-zinc-950 bg-zinc-950 text-white shadow-[0_18px_36px_rgba(9,9,11,0.16)]'
                        : 'border-zinc-300 bg-white text-zinc-950 shadow-xs group-hover:border-zinc-950 group-hover:shadow-md'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                            isOpen
                              ? 'border-zinc-700 bg-zinc-900 text-zinc-200'
                              : 'border-zinc-200 bg-zinc-50 text-zinc-600'
                          }`}
                        >
                          {project.badge}
                        </span>
                        <span className="font-mono text-xs text-zinc-400">
                          {project.index}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-base font-bold leading-snug tracking-tight">
                          {project.title}
                        </h3>
                        <p
                          className={`mt-1 text-xs ${
                            isOpen ? 'text-zinc-400' : 'text-zinc-500'
                          }`}
                        >
                          {project.meta}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`mt-5 flex items-center justify-between border-t pt-3 font-mono text-[11px] ${
                        isOpen
                          ? 'border-zinc-800 text-zinc-300'
                          : 'border-dashed border-zinc-200 text-zinc-500 group-hover:text-zinc-950'
                      }`}
                    >
                      <span>
                        {project.features.length} features · {project.technologies.length} tools
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold">
                        {isOpen ? 'Opened' : 'Open'}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            )
          })}
        </div>

        {/* Open Folder Contents Inspector ("Inside the Folder") */}
        <div
          key={activeProject.id}
          className="border-t border-zinc-200 bg-zinc-50/40 transition-opacity duration-300"
        >
          {/* Folder Path / Address Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-white px-6 py-3.5 sm:px-10">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500">
              <FolderOpen className="h-4 w-4 text-zinc-950" />
              <span>~/projects</span>
              <span className="text-zinc-300">/</span>
              <span className="font-semibold text-zinc-950">
                {activeProject.folderName}
              </span>
              <span className="hidden text-zinc-300 sm:inline">/</span>
              <span className="hidden items-center gap-1.5 border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[10px] text-zinc-600 sm:inline-flex">
                <FileText className="h-3 w-3" />
                overview.md
              </span>
              <span className="hidden items-center gap-1.5 border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[10px] text-zinc-600 sm:inline-flex">
                <FileCode2 className="h-3 w-3" />
                stack.config
              </span>
              {activeProject.previewImage && (
                <button
                  type="button"
                  onClick={() => setLightboxProject(activeProject)}
                  className="hidden items-center gap-1.5 border border-zinc-300 bg-white px-2 py-0.5 text-[10px] text-zinc-800 transition hover:border-zinc-950 sm:inline-flex cursor-pointer"
                >
                  <ImageIcon className="h-3 w-3" />
                  preview.jpg
                </button>
              )}
            </div>

            {activeProject.liveUrl && (
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-zinc-950 bg-zinc-950 px-3 py-1.5 font-mono text-xs font-semibold text-white transition hover:bg-white hover:text-zinc-950"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>{activeProject.liveLabel ?? 'Live Website'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          {/* Folder File Sheets */}
          <div className="grid grid-cols-1 divide-y divide-zinc-200 lg:grid-cols-[1.12fr_1fr] lg:divide-x lg:divide-y-0">
            {/* Sheet 1: overview.md + colorful tech stack keys */}
            <div className="flex flex-col justify-between gap-6 bg-white p-6 sm:p-10">
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="border border-zinc-950 bg-zinc-950 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
                      {activeProject.badge}
                    </span>
                    <span className="inline-flex items-center gap-1.5 border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-700">
                      <Users className="h-3 w-3 text-zinc-500" />
                      {activeProject.meta}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                    {activeProject.title}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                    {activeProject.subtitle}
                  </p>
                </div>

                <div className="border-l-2 border-zinc-950 pl-4 text-sm leading-relaxed text-zinc-700 sm:text-[15px]">
                  {activeProject.description}
                </div>

                {activeProject.contributions && (
                  <div className="relative border border-zinc-200 bg-zinc-50/70 p-4">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-px -left-px h-2.5 w-2.5 border-l-2 border-t-2 border-zinc-950"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-px -bottom-px h-2.5 w-2.5 border-r-2 border-b-2 border-zinc-950"
                    />
                    <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-950">
                      My Contributions
                    </p>
                    <p className="text-sm leading-relaxed text-zinc-600">
                      {activeProject.contributions}
                    </p>
                  </div>
                )}

                {activeProject.liveUrl && (
                  <div className="pt-1">
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-950 transition hover:border-zinc-950 hover:bg-zinc-50"
                    >
                      <Globe className="h-3.5 w-3.5 text-zinc-600" />
                      <span>Live Website: {activeProject.liveLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                )}
              </div>

              {/* Colorful Keyboard Keycaps Tech Stack */}
              <div className="space-y-3 border-t border-dashed border-zinc-200 pt-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-950">
                    Tech Stack Used
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400">
                    {String(activeProject.technologies.length).padStart(2, '0')} Keys // stack.config
                  </span>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#0d0e12] p-3.5 shadow-[0_12px_28px_rgba(9,9,11,0.12)]">
                  <div className="flex flex-wrap gap-2.5">
                    {activeProject.technologies.map((tech) => {
                      const keySpec = resolveTechKey(tech)
                      const TechIcon = keySpec.icon
                      return (
                        <div
                          key={tech}
                          className="group inline-flex h-11 select-none items-center gap-2 rounded-lg border-t border-white/35 px-3 transition-all duration-150 hover:translate-y-[2px] active:translate-y-[4px]"
                          style={{
                            background: `linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 45%, rgba(0,0,0,0.14) 100%), ${keySpec.faceBg}`,
                            color: keySpec.textColor,
                            boxShadow: `0 5px 0 ${keySpec.skirtColor}, 0 8px 14px rgba(0,0,0,0.45)`,
                          }}
                        >
                          <TechIcon className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-110" />
                          <span className="font-mono text-[11px] font-bold tracking-tight">
                            {tech}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Sheet 2: features.list + preview.jpg (if available) */}
            <div className="flex flex-col justify-between gap-7 bg-zinc-50/40 p-6 sm:p-10">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-200 pb-2.5">
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-950">
                    Key Features
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400">
                    {String(activeProject.features.length).padStart(2, '0')} Items
                  </span>
                </div>

                <ul className="divide-y divide-zinc-200 border border-zinc-200 bg-white">
                  {activeProject.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 px-4 py-3 text-sm text-zinc-700"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border border-zinc-950 bg-zinc-950 text-white">
                        <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeProject.previewImage && (
                <div className="space-y-2.5 border-t border-zinc-200 pt-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-950">
                      Interface Preview
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxProject(activeProject)}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-600 transition hover:text-zinc-950 cursor-pointer"
                    >
                      <Expand className="h-3 w-3" />
                      Expand full view
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxProject(activeProject)}
                    className="group relative block w-full overflow-hidden border border-zinc-300 bg-white text-left shadow-xs transition hover:border-zinc-950 hover:shadow-md cursor-pointer"
                  >
                    {/* Minimal browser frame header */}
                    <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-3 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-zinc-300" />
                        <span className="h-2 w-2 rounded-full bg-zinc-300" />
                        <span className="h-2 w-2 rounded-full bg-zinc-300" />
                      </div>
                      <span className="font-mono text-[10px] text-zinc-500">
                        {activeProject.liveLabel ?? 'preview.jpg'}
                      </span>
                      <Expand className="h-3 w-3 text-zinc-400 transition group-hover:text-zinc-950" />
                    </div>

                    <div className="relative h-60 w-full overflow-hidden bg-zinc-100">
                      <img
                        src={activeProject.previewImage}
                        alt={activeProject.previewCaption ?? activeProject.title}
                        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-zinc-950/75 via-zinc-950/25 to-transparent px-3.5 py-3">
                        <span className="font-mono text-[10px] text-white/90">
                          {activeProject.previewCaption}
                        </span>
                        <span className="shrink-0 border border-white/30 bg-zinc-950/70 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-xs">
                          Click to expand
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full Screenshot Lightbox Modal */}
      {lightboxProject?.previewImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxProject.title}
          onClick={() => setLightboxProject(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col border border-zinc-300 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3.5">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                  {lightboxProject.folderName} // preview.jpg
                </p>
                <h4 className="truncate font-display text-sm font-bold text-zinc-950 sm:text-base">
                  {lightboxProject.title}
                </h4>
              </div>
              <div className="flex items-center gap-2">
                {lightboxProject.liveUrl && (
                  <a
                    href={lightboxProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 border border-zinc-950 bg-zinc-950 px-3 py-1.5 font-mono text-xs font-semibold text-white transition hover:bg-zinc-800"
                  >
                    <span>Visit {lightboxProject.liveLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxProject(null)}
                  aria-label="Close preview"
                  className="flex h-8 w-8 items-center justify-center border border-zinc-200 text-zinc-600 transition hover:border-zinc-950 hover:text-zinc-950 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto bg-zinc-100 p-4 sm:p-6">
              <img
                src={lightboxProject.previewImage}
                alt={lightboxProject.previewCaption ?? lightboxProject.title}
                className="mx-auto w-full max-w-3xl border border-zinc-200 bg-white shadow-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
