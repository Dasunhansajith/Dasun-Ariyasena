import { useEffect, useState } from 'react'
import { D_LOGO_LEFT_PATH, D_LOGO_RIGHT_PATH } from './DLogo'

interface PreloaderProps {
  onComplete: () => void
}

const TOTAL_DURATION_MS = 5000
const EXIT_START_MS = 4350

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const startTime = performance.now()
    let rafId = 0

    const tick = (now: number) => {
      const elapsed = now - startTime
      const pct = Math.min(100, Math.round((elapsed / EXIT_START_MS) * 100))
      setProgress(pct)

      if (elapsed < EXIT_START_MS) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    rafId = window.requestAnimationFrame(tick)

    const exitTimer = window.setTimeout(() => {
      setProgress(100)
      setExiting(true)
    }, EXIT_START_MS)

    const doneTimer = window.setTimeout(() => {
      document.body.style.overflow = originalOverflow
      onComplete()
    }, TOTAL_DURATION_MS)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
      document.body.style.overflow = originalOverflow
    }
  }, [onComplete])

  const statusText =
    progress < 32
      ? 'ASSEMBLING IDENTITY'
      : progress < 72
        ? 'INITIALIZING ARCHITECTURE'
        : progress < 100
          ? 'PREPARING EXPERIENCE'
          : 'READY'

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-white transition-all duration-700 ease-out ${
        exiting ? 'pointer-events-none opacity-0 scale-[1.03]' : 'opacity-100 scale-100'
      }`}
    >
      {/* Architectural Grid Lines */}
      <div className="architectural-grid pointer-events-none absolute inset-0 opacity-80" />

      {/* Center vertical and horizontal guide hairlines */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-zinc-200/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-zinc-200/80"
      />

      {/* Animated Center Stage */}
      <div className="relative z-10 flex flex-col items-center px-6">
        {/* Corner L-brackets framing the D logo */}
        <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-5 w-5 border-l-2 border-t-2 border-zinc-950"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-5 w-5 border-r-2 border-t-2 border-zinc-950"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-l-2 border-b-2 border-zinc-950"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-r-2 border-b-2 border-zinc-950"
          />

          {/* Subtle rotating orbital dashed ring */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <g style={{ transformOrigin: '110px 110px' }} className="animate-spin-slow">
              <circle
                cx="110"
                cy="110"
                r="92"
                stroke="#e4e4e7"
                strokeWidth="1"
                strokeDasharray="10 6"
              />
            </g>
          </svg>

          {/* Split D Logo: Left half drops from top, Right half rises from bottom */}
          <svg
            viewBox="240 230 544 516"
            className="relative z-10 h-36 w-36 overflow-visible text-zinc-950 sm:h-40 sm:w-40"
            fill="currentColor"
            aria-hidden="true"
          >
            <g className="preloader-d-left">
              <path d={D_LOGO_LEFT_PATH} />
            </g>
            <g className="preloader-d-right">
              <path d={D_LOGO_RIGHT_PATH} />
            </g>
          </svg>
        </div>

        {/* Brand & Progress Readout */}
        <div className="mt-8 w-64 space-y-3 text-center sm:w-72">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-zinc-500">
            <span>{statusText}</span>
            <span className="font-semibold text-zinc-950">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>

          <div className="h-[2px] w-full overflow-hidden bg-zinc-200">
            <div
              className="h-full bg-zinc-950 transition-[width] duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400">
            DASUN ARIYASENA // PORTFOLIO
          </p>
        </div>
      </div>
    </div>
  )
}
