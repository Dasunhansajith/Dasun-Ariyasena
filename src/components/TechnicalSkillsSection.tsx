import { ChevronLeft, ChevronRight, Keyboard } from 'lucide-react'
import { useState } from 'react'
import {
  SKILL_CATEGORIES,
  SKILLS,
  type SkillCategory,
  type SkillItem,
} from '../data/skills'
import { Reveal } from './Reveal'

export function TechnicalSkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All')
  const [activeSkillId, setActiveSkillId] = useState<string>('react')
  const [pressedId, setPressedId] = useState<string | null>(null)

  const activeSkill: SkillItem =
    SKILLS.find((s) => s.id === activeSkillId) ?? SKILLS[0]

  const activeIndex = SKILLS.findIndex((s) => s.id === activeSkill.id)

  const handleSelectSkill = (skill: SkillItem) => {
    setActiveSkillId(skill.id)
    setPressedId(skill.id)
    window.setTimeout(() => {
      setPressedId((curr) => (curr === skill.id ? null : curr))
    }, 180)
  }

  const handleStep = (delta: number) => {
    const nextIdx = (activeIndex + delta + SKILLS.length) % SKILLS.length
    handleSelectSkill(SKILLS[nextIdx])
  }

  const handleCategoryClick = (category: 'All' | SkillCategory) => {
    setSelectedCategory(category)
    if (category !== 'All') {
      const firstInCat = SKILLS.find((s) => s.category === category)
      if (firstInCat) setActiveSkillId(firstInCat.id)
    }
  }

  const ActiveIcon = activeSkill.icon

  return (
    <section id="skills" className="border-t border-zinc-200 bg-white">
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
                <span>03 // Technical Skills</span>
              </Reveal>
              <Reveal variant="line-x" delayMs={100} durationMs={750} className="h-px w-12 bg-zinc-300" />
            </div>
            <Reveal variant="clip-up" delayMs={120} durationMs={700}>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                Technologies &amp; Tools I Work With
              </h2>
            </Reveal>
          </div>

          <Reveal variant="slide-right" delayMs={180} durationMs={600}>
            <div className="inline-flex items-center gap-2 border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs text-zinc-600">
              <Keyboard className="h-3.5 w-3.5 text-zinc-950" />
              <span>(hint: press a key)</span>
            </div>
          </Reveal>
        </div>

        {/* Category Filter Strip */}
        <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200 bg-zinc-50/60 px-6 py-3.5 sm:px-10">
          <button
            type="button"
            onClick={() => handleCategoryClick('All')}
            className={`border px-3 py-1.5 font-mono text-[11px] font-medium transition cursor-pointer ${
              selectedCategory === 'All'
                ? 'border-zinc-950 bg-zinc-950 text-white'
                : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-950 hover:text-zinc-950'
            }`}
          >
            All ({SKILLS.length})
          </button>
          {SKILL_CATEGORIES.map((category) => {
            const count = SKILLS.filter((s) => s.category === category).length
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryClick(category)}
                className={`border px-3 py-1.5 font-mono text-[11px] font-medium transition cursor-pointer ${
                  active
                    ? 'border-zinc-950 bg-zinc-950 text-white'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-950 hover:text-zinc-950'
                }`}
              >
                {category} ({count})
              </button>
            )
          })}
        </div>

        {/* Interactive Split: Keycap Inspector + 3D Mechanical Keyboard */}
        <div className="grid grid-cols-1 divide-y divide-zinc-200 lg:grid-cols-[0.84fr_1.36fr] lg:divide-x lg:divide-y-0">
          {/* Left Panel: Selected Keycap Readout */}
          <Reveal variant="slide-left" delayMs={100} durationMs={700} className="flex flex-col justify-between p-6 sm:p-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
                <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                  Active Keycap // {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous skill key"
                    className="flex h-7 w-7 items-center justify-center border border-zinc-200 bg-white text-zinc-700 transition hover:border-zinc-950 hover:text-zinc-950 cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Next skill key"
                    className="flex h-7 w-7 items-center justify-center border border-zinc-200 bg-white text-zinc-700 transition hover:border-zinc-950 hover:text-zinc-950 cursor-pointer"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Enlarged 3D Keycap Card */}
              <div className="relative border border-zinc-200 bg-zinc-50/70 p-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-l-2 border-t-2 border-zinc-950"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-px -bottom-px h-3 w-3 border-r-2 border-b-2 border-zinc-950"
                />

                <div className="flex items-start gap-5">
                  {/* Enlarged Keycap */}
                  <div
                    className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl border-t border-white/40 transition-all duration-300"
                    style={{
                      background: `linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(0,0,0,0.1) 100%), ${activeSkill.faceBg}`,
                      color: activeSkill.textColor,
                      boxShadow: `0 7px 0 ${activeSkill.skirtColor}, 0 14px 24px rgba(9,9,11,0.18)`,
                    }}
                  >
                    <ActiveIcon className="h-9 w-9" />
                    <span className="mt-1 font-mono text-[9px] font-bold tracking-wider opacity-85">
                      {activeSkill.keyLabel}
                    </span>
                  </div>

                  <div className="min-w-0 space-y-1.5 pt-0.5">
                    <span className="inline-block border border-zinc-300 bg-white px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-600">
                      {activeSkill.category}
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight text-zinc-950">
                      {activeSkill.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 border-t border-dashed border-zinc-300 pt-4 text-sm leading-relaxed text-zinc-600">
                  {activeSkill.summary}
                </p>
              </div>
            </div>

            {/* Keyboard Quick Hint Footer */}
            <div className="mt-6 border-t border-zinc-200 pt-4">
              <p className="font-mono text-[11px] leading-relaxed text-zinc-500">
                Click or hover any keycap on the mechanical deck to inspect its role across full-stack, cloud, and AI workflows.
              </p>
            </div>
          </Reveal>

          {/* Right Panel: Tactile 3D Mechanical Keyboard Deck */}
          <Reveal variant="scale-in" delayMs={160} durationMs={750} className="p-5 sm:p-8 bg-white">
            <div className="rounded-2xl border border-zinc-800 bg-[#121318] p-4 shadow-[0_24px_55px_rgba(9,9,11,0.16)] sm:p-6">
              {/* Top Keyboard Chassis Bar */}
              <div className="mb-4 flex items-center justify-between border-b border-zinc-800/90 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-zinc-400">
                    TECH-DECK // 33 KEYS
                  </span>
                </div>
                <span className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  Tactile Matrix
                </span>
              </div>

              {/* Recessed Key Well */}
              <div className="rounded-xl border border-zinc-800/80 bg-[#08090c] p-3 sm:p-4">
                <div className="grid grid-cols-4 gap-x-2 gap-y-3.5 sm:grid-cols-6 sm:gap-x-2.5 sm:gap-y-4">
                  {SKILLS.map((skill) => {
                    const Icon = skill.icon
                    const isSelected = skill.id === activeSkill.id
                    const isPressed = pressedId === skill.id || isSelected
                    const isDimmed =
                      selectedCategory !== 'All' &&
                      skill.category !== selectedCategory

                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => handleSelectSkill(skill)}
                        onMouseEnter={() => setActiveSkillId(skill.id)}
                        aria-label={`${skill.name} (${skill.category})`}
                        aria-pressed={isSelected}
                        className={`group relative flex h-16 flex-col items-center justify-center rounded-lg border-t border-white/35 px-1 transition-all duration-150 focus:outline-none cursor-pointer sm:h-[70px] ${
                          isDimmed
                            ? 'opacity-25 saturate-50 hover:opacity-80 hover:saturate-100'
                            : 'opacity-100'
                        } ${isSelected ? 'ring-2 ring-white/90 ring-offset-2 ring-offset-[#08090c]' : ''}`}
                        style={{
                          background: `linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 45%, rgba(0,0,0,0.14) 100%), ${skill.faceBg}`,
                          color: skill.textColor,
                          transform: isPressed
                            ? 'translateY(4px)'
                            : 'translateY(0px)',
                          boxShadow: isPressed
                            ? `0 2px 0 ${skill.skirtColor}, 0 4px 8px rgba(0, 0, 0, 0.5)`
                            : `0 6px 0 ${skill.skirtColor}, 0 10px 16px rgba(0, 0, 0, 0.45)`,
                        }}
                      >
                        <Icon className="h-6 w-6 transition-transform duration-150 group-hover:scale-110 sm:h-7 sm:w-7" />
                        <span className="mt-1 max-w-full truncate font-mono text-[9px] font-bold tracking-tight opacity-90">
                          {skill.keyLabel}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Bottom Keyboard Status Bar */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                <span>Selected: {activeSkill.name}</span>
                <span>{activeSkill.category}</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Clean Categorized Skills Reference Matrix */}
        <div className="grid grid-cols-1 divide-y divide-zinc-200 border-t border-zinc-200 sm:grid-cols-2 sm:divide-x lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const items = SKILLS.filter((s) => s.category === category)
            return (
              <Reveal
                key={category}
                variant="fade-up"
                delayMs={60 + idx * 70}
                durationMs={600}
                className="flex"
              >
                <div className="w-full p-5 sm:p-6">
                  <div className="mb-3 flex items-center justify-between border-b border-dashed border-zinc-200 pb-2">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-950">
                      {category}
                    </h3>
                    <span className="font-mono text-[11px] text-zinc-400">
                      {String(items.length).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((item) => {
                      const ItemIcon = item.icon
                      const isCurrent = item.id === activeSkill.id
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectSkill(item)}
                          className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                            isCurrent
                              ? 'border-zinc-950 bg-zinc-950 text-white'
                              : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-950 hover:text-zinc-950'
                          }`}
                        >
                          <ItemIcon className="h-3.5 w-3.5 shrink-0" />
                          <span>{item.name}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
