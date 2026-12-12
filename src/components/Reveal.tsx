import { useEffect, useRef, useState, type ReactNode } from 'react'

export type RevealVariant =
  | 'fade-up'
  | 'fade-down'
  | 'slide-left'
  | 'slide-right'
  | 'scale-in'
  | 'clip-up'
  | 'line-x'

interface RevealProps {
  children?: ReactNode
  variant?: RevealVariant
  delayMs?: number
  durationMs?: number
  className?: string
  immediate?: boolean
  wait?: boolean
}

const HIDDEN_CLASSES: Record<RevealVariant, string> = {
  'fade-up': 'opacity-0 translate-y-6',
  'fade-down': 'opacity-0 -translate-y-4',
  'slide-left': 'opacity-0 -translate-x-7',
  'slide-right': 'opacity-0 translate-x-7',
  'scale-in': 'opacity-0 scale-[0.95]',
  'clip-up': 'opacity-0 translate-y-3 [clip-path:inset(0_0_100%_0)]',
  'line-x': 'scale-x-0 origin-left',
}

const VISIBLE_CLASSES: Record<RevealVariant, string> = {
  'fade-up': 'opacity-100 translate-y-0',
  'fade-down': 'opacity-100 translate-y-0',
  'slide-left': 'opacity-100 translate-x-0',
  'slide-right': 'opacity-100 translate-x-0',
  'scale-in': 'opacity-100 scale-100',
  'clip-up': 'opacity-100 translate-y-0 [clip-path:inset(0_0_0%_0)]',
  'line-x': 'scale-x-100 origin-left',
}

export function Reveal({
  children,
  variant = 'fade-up',
  delayMs = 0,
  durationMs = 650,
  className = '',
  immediate = false,
  wait = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    if (wait) return

    if (immediate) {
      const frame = window.requestAnimationFrame(() => setVisible(true))
      return () => window.cancelAnimationFrame(frame)
    }

    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [immediate, wait])

  const stateClass =
    !wait && visible ? VISIBLE_CLASSES[variant] : HIDDEN_CLASSES[variant]

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${durationMs}ms`,
        transitionDelay: `${delayMs}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`transition-all will-change-transform motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${stateClass} ${className}`}
    >
      {children}
    </div>
  )
}
