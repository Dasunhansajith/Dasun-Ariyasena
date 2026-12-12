import { useEffect, useState } from 'react'

interface TypewriterTextProps {
  text: string
  speedMs?: number
  startDelayMs?: number
  ready?: boolean
  className?: string
  cursorClassName?: string
}

export function TypewriterText({
  text,
  speedMs = 85,
  startDelayMs = 180,
  ready = true,
  className = '',
  cursorClassName = '',
}: TypewriterTextProps) {
  const [visibleCount, setVisibleCount] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!ready) return
    const startTimer = window.setTimeout(() => {
      setStarted(true)
    }, startDelayMs)

    return () => window.clearTimeout(startTimer)
  }, [ready, startDelayMs])

  useEffect(() => {
    if (!started || visibleCount >= text.length) return

    const charTimer = window.setTimeout(() => {
      setVisibleCount((prev) => prev + 1)
    }, speedMs)

    return () => window.clearTimeout(charTimer)
  }, [started, visibleCount, text.length, speedMs])

  const displayed = text.slice(0, visibleCount)
  const isTyping = started && visibleCount < text.length

  return (
    <span className={`inline-flex items-baseline ${className}`} aria-label={text}>
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className={`ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.06em] bg-zinc-950 ${
          isTyping ? 'opacity-100' : 'animate-cursor-blink'
        } ${cursorClassName}`}
      />
    </span>
  )
}
