'use client'

import { useTheme } from 'next-themes'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const knobRef = useRef<HTMLSpanElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => setMounted(true), [])

  const isDark = theme === 'dark'

  const handleToggle = () => {
    const next = isDark ? 'light' : 'dark'

    // Slide knob
    gsap.to(knobRef.current, {
      x: isDark ? 24 : 0,
      duration: 0.38,
      ease: 'back.out(1.7)',
    })

    // Pulse glow
    gsap.fromTo(btnRef.current,
      { boxShadow: `0 0 0 0px ${isDark ? 'rgba(253,220,90,0.55)' : 'rgba(244,165,176,0.55)'}` },
      { boxShadow: `0 0 0 10px transparent`, duration: 0.55, ease: 'power2.out' }
    )

    setTheme(next)
  }

  // Skeleton to prevent layout shift during hydration
  if (!mounted) {
    return (
      <div className="w-[52px] h-[28px] rounded-full bg-white/10 animate-pulse shrink-0" />
    )
  }

  return (
    <button
      ref={btnRef}
      onClick={handleToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={[
        'relative flex items-center shrink-0 w-[52px] h-[28px] rounded-full px-1 cursor-none',
        'transition-colors duration-500 outline-none border',
        isDark
          ? 'bg-white/10 border-white/15 hover:border-white/30'
          : 'bg-amber-50 border-amber-200 hover:border-amber-300',
      ].join(' ')}
    >
      {/* Track icons */}
      <span className="absolute left-[6px] text-[11px] select-none pointer-events-none">
        {isDark ? '🌙' : ''}
      </span>
      <span className="absolute right-[6px] text-[11px] select-none pointer-events-none">
        {isDark ? '' : '☀️'}
      </span>

      {/* Knob */}
      <span
        ref={knobRef}
        style={{ transform: isDark ? 'translateX(0px)' : 'translateX(24px)' }}
        className={[
          'relative z-10 flex items-center justify-center',
          'w-5 h-5 rounded-full text-[10px] shadow-md shrink-0',
          'transition-colors duration-500',
          isDark
            ? 'bg-linear-to-br from-indigo-400 to-purple-500 text-white'
            : 'bg-linear-to-br from-amber-300 to-orange-400 text-white',
        ].join(' ')}
      >
        {isDark ? '🌙' : '☀️'}
      </span>
    </button>
  )
}
