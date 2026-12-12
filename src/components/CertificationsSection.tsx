import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Expand,
  ShieldCheck,
  X,
} from 'lucide-react'
import { useState } from 'react'
import {
  CERT_CATEGORIES,
  CERTIFICATES,
  type CertCategory,
  type CertificateItem,
} from '../data/certificates'
import { Reveal } from './Reveal'

export function CertificationsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CertCategory>('All')
  const [lightboxCert, setLightboxCert] = useState<CertificateItem | null>(null)

  const filteredCerts =
    selectedCategory === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === selectedCategory)

  const lightboxIndex = lightboxCert
    ? filteredCerts.findIndex((c) => c.id === lightboxCert.id)
    : -1

  const stepLightbox = (delta: number) => {
    if (filteredCerts.length === 0 || lightboxIndex < 0) return
    const nextIdx =
      (lightboxIndex + delta + filteredCerts.length) % filteredCerts.length
    setLightboxCert(filteredCerts[nextIdx])
  }

  return (
    <section id="certifications" className="border-t border-zinc-200 bg-white">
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
                <span>05 // Certifications</span>
              </Reveal>
              <Reveal variant="line-x" delayMs={100} durationMs={750} className="h-px w-12 bg-zinc-300" />
            </div>
            <Reveal variant="clip-up" delayMs={120} durationMs={700}>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                Certifications &amp; Professional Learning
              </h2>
            </Reveal>
          </div>

          <Reveal variant="slide-right" delayMs={180} durationMs={600}>
            <div className="inline-flex items-center gap-2 border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs text-zinc-600">
              <Award className="h-3.5 w-3.5 text-zinc-950" />
              <span>{CERTIFICATES.length} Verified Credentials</span>
            </div>
          </Reveal>
        </div>

        {/* Category Filter Strip */}
        <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200 bg-zinc-50/60 px-6 py-3.5 sm:px-10">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`border px-3 py-1.5 font-mono text-[11px] font-medium transition cursor-pointer ${
              selectedCategory === 'All'
                ? 'border-zinc-950 bg-zinc-950 text-white'
                : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-950 hover:text-zinc-950'
            }`}
          >
            All ({CERTIFICATES.length})
          </button>
          {CERT_CATEGORIES.map((category) => {
            const count = CERTIFICATES.filter((c) => c.category === category).length
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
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

        {/* Certificate Photo Gallery */}
        <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 sm:p-10 lg:grid-cols-3">
          {filteredCerts.map((cert, idx) => (
            <Reveal
              key={cert.id}
              variant="fade-up"
              delayMs={50 + (idx % 6) * 75}
              durationMs={600}
              className="flex"
            >
              <article className="group flex w-full flex-col justify-between border border-zinc-200 bg-white transition-all duration-300 hover:border-zinc-950 hover:shadow-[0_14px_30px_rgba(9,9,11,0.08)]">
                {/* Top Card Strip */}
                <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  <span className="font-semibold text-zinc-400">
                    {cert.index} // {cert.category}
                  </span>
                  <span>{cert.date}</span>
                </div>

                {/* Certificate Photo Frame */}
                <button
                  type="button"
                  onClick={() => setLightboxCert(cert)}
                  aria-label={`Inspect ${cert.title} certificate`}
                  className="relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-200 bg-zinc-50 p-2.5 text-left focus:outline-none cursor-pointer"
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} — ${cert.issuer}`}
                    loading="lazy"
                    className="h-full w-full border border-zinc-200/80 bg-white object-contain shadow-xs transition duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1 border border-zinc-950/80 bg-zinc-950/85 px-2.5 py-1 font-mono text-[10px] text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-3 w-3" />
                    View
                  </span>
                </button>

                {/* Certificate Metadata Footer */}
                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <div className="space-y-1">
                    <h3 className="font-display text-sm font-bold leading-snug text-zinc-950">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-medium text-zinc-500">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-dashed border-zinc-200 pt-2.5 font-mono text-[10px] text-zinc-500">
                    <span className="inline-flex items-center gap-1 truncate">
                      <ShieldCheck className="h-3 w-3 shrink-0 text-emerald-600" />
                      {cert.credentialId ? `ID: ${cert.credentialId}` : 'Verified'}
                    </span>

                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-zinc-950 underline decoration-zinc-300 underline-offset-2 transition hover:decoration-zinc-950"
                      >
                        Verify
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setLightboxCert(cert)}
                        className="shrink-0 font-semibold text-zinc-700 transition hover:text-zinc-950 cursor-pointer"
                      >
                        Inspect
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Full-Resolution Certificate Lightbox Modal */}
      {lightboxCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxCert.title}
          onClick={() => setLightboxCert(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col border border-zinc-300 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-5 py-3.5">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                  {lightboxCert.index} // {lightboxCert.issuer} · {lightboxCert.date}
                </p>
                <h4 className="truncate font-display text-sm font-bold text-zinc-950 sm:text-base">
                  {lightboxCert.title}
                </h4>
              </div>

              <div className="flex items-center gap-2">
                {lightboxCert.verifyUrl && (
                  <a
                    href={lightboxCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 border border-zinc-950 bg-zinc-950 px-3 py-1.5 font-mono text-xs font-semibold text-white transition hover:bg-zinc-800"
                  >
                    <span>Verify</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous certificate"
                  className="flex h-8 w-8 items-center justify-center border border-zinc-200 text-zinc-700 transition hover:border-zinc-950 hover:text-zinc-950 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next certificate"
                  className="flex h-8 w-8 items-center justify-center border border-zinc-200 text-zinc-700 transition hover:border-zinc-950 hover:text-zinc-950 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxCert(null)}
                  aria-label="Close certificate preview"
                  className="flex h-8 w-8 items-center justify-center border border-zinc-200 text-zinc-600 transition hover:border-zinc-950 hover:text-zinc-950 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto bg-zinc-100 p-4 sm:p-6">
              <img
                src={lightboxCert.image}
                alt={`${lightboxCert.title} — ${lightboxCert.issuer}`}
                className="mx-auto max-h-[72vh] w-auto border border-zinc-200 bg-white object-contain shadow-lg"
              />
            </div>

            {lightboxCert.credentialId && (
              <div className="border-t border-zinc-200 bg-white px-5 py-2.5 font-mono text-[11px] text-zinc-500">
                Credential / Verification Code:{' '}
                <span className="font-semibold text-zinc-950">
                  {lightboxCert.credentialId}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
