import { Download, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { DLogo } from './DLogo'

interface NavbarProps {
  onOpenCv: () => void
}

export function Navbar({ onOpenCv }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between border-x border-zinc-200 px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 text-sm font-semibold tracking-tight text-zinc-950"
        >
          <span className="flex h-7 w-7 items-center justify-center border border-zinc-950 bg-zinc-950 p-1.5 text-white transition group-hover:bg-white group-hover:text-zinc-950">
            <DLogo className="h-full w-full" />
          </span>
          <span className="hidden font-mono text-xs uppercase tracking-widest text-zinc-500 sm:inline">
            Dasun Ariyasena
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <a
            href="#top"
            className="text-xs font-medium uppercase tracking-wider text-zinc-600 transition hover:text-zinc-950"
          >
            Home
          </a>
          <a
            href="#about"
            className="text-xs font-medium uppercase tracking-wider text-zinc-600 transition hover:text-zinc-950"
          >
            About
          </a>
          <a
            href="#skills"
            className="text-xs font-medium uppercase tracking-wider text-zinc-600 transition hover:text-zinc-950"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="text-xs font-medium uppercase tracking-wider text-zinc-600 transition hover:text-zinc-950"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="text-xs font-medium uppercase tracking-wider text-zinc-600 transition hover:text-zinc-950"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex items-center gap-1.5 border border-zinc-950 bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white hover:text-zinc-950 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Download CV
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="flex h-9 w-9 items-center justify-center border border-zinc-200 text-zinc-800 transition hover:border-zinc-950 md:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav className="mx-auto flex max-w-6xl flex-col divide-y divide-zinc-200 border-x border-t border-zinc-200 bg-white md:hidden">
          <a
            href="#top"
            onClick={() => setMobileOpen(false)}
            className="px-6 py-3.5 text-xs font-medium uppercase tracking-wider text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950"
          >
            Home
          </a>
          <a
            href="#about"
            onClick={() => setMobileOpen(false)}
            className="px-6 py-3.5 text-xs font-medium uppercase tracking-wider text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950"
          >
            About
          </a>
          <a
            href="#skills"
            onClick={() => setMobileOpen(false)}
            className="px-6 py-3.5 text-xs font-medium uppercase tracking-wider text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950"
          >
            Skills
          </a>
          <a
            href="#projects"
            onClick={() => setMobileOpen(false)}
            className="px-6 py-3.5 text-xs font-medium uppercase tracking-wider text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950"
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="px-6 py-3.5 text-xs font-medium uppercase tracking-wider text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950"
          >
            Contact
          </a>
          <div className="p-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenCv()
              }}
              className="inline-flex w-full items-center justify-center gap-2 border border-zinc-950 bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-800 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Download CV
            </button>
          </div>
        </nav>
      )}
    </header>
  )
}
