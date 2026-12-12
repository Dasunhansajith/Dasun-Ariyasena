import { useState } from 'react'
import { AboutSection } from './components/AboutSection'
import { CertificationsSection } from './components/CertificationsSection'
import { ContactModal } from './components/ContactModal'
import { ContactSection } from './components/ContactSection'
import { CvModal } from './components/CvModal'
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection'
import { Hero } from './components/Hero'
import { LeadershipSection } from './components/LeadershipSection'
import { Navbar } from './components/Navbar'
import { Preloader } from './components/Preloader'
import { Reveal } from './components/Reveal'
import { TeamValueSection } from './components/TeamValueSection'
import { TechnicalSkillsSection } from './components/TechnicalSkillsSection'
import { CONTACT_INFO } from './data/contact'

const CURRENT_YEAR = new Date().getFullYear()

function App() {
  const [loaded, setLoaded] = useState(false)
  const [cvOpen, setCvOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white text-zinc-950">
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}

      <Navbar onOpenCv={() => setCvOpen(true)} />

      <main>
        <Hero
          ready={loaded}
          onOpenCv={() => setCvOpen(true)}
          onOpenContact={() => setContactOpen(true)}
        />
        <AboutSection />
        <TechnicalSkillsSection />
        <FeaturedProjectsSection />
        <CertificationsSection />
        <LeadershipSection />
        <TeamValueSection />
        <ContactSection />
      </main>

      <footer className="border-t border-zinc-200 bg-white">
        <Reveal variant="fade-up" durationMs={600}>
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-x border-zinc-200 px-6 py-6 text-xs text-zinc-500 sm:flex-row sm:px-10">
            <p className="font-mono">
              &copy; {CURRENT_YEAR} DASUN ARIYASENA. Built with React, TypeScript &amp; Tailwind CSS.
            </p>
            <div className="flex items-center gap-4 font-mono">
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-zinc-950"
              >
                LinkedIn
              </a>
              <span className="text-zinc-300">/</span>
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-zinc-950"
              >
                GitHub
              </a>
              <span className="text-zinc-300">/</span>
              <a href="#top" className="transition hover:text-zinc-950">
                Top
              </a>
              <span className="text-zinc-300">/</span>
              <button
                type="button"
                onClick={() => setCvOpen(true)}
                className="transition hover:text-zinc-950 cursor-pointer"
              >
                CV
              </button>
              <span className="text-zinc-300">/</span>
              <a href="#contact" className="transition hover:text-zinc-950">
                Contact
              </a>
            </div>
          </div>
        </Reveal>
      </footer>

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  )
}

export default App
