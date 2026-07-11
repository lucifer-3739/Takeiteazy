'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import gsap from 'gsap'
import ThemeToggle from '@/components/ThemeToggle'

export default function Navbar() {
  const navRef  = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { theme } = useTheme()
  const isDark  = theme === 'dark'
  const isHome  = pathname === '/'

  useEffect(() => {
    /* entrance */
    gsap.fromTo(navRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.1 }
    )
    /* scrolled class */
    const nav = navRef.current
    const onScroll = () => nav?.classList.toggle('scrolled-nav', window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* sync dark-nav class when theme changes */
  useEffect(() => {
    navRef.current?.classList.toggle('dark-nav', isDark)
  }, [isDark])

  const links = [
    { href: '/menu/celebration', label: 'Celebration' },
    { href: '/menu/wedding',     label: 'Wedding'     },
    { href: '/menu/seasonal',    label: 'Seasonal'    },
    { href: isHome ? '#about' : '/#about', label: 'Our Story' },
  ]

  const linkCls = (href: string) =>
    [
      'font-body text-[0.78rem] tracking-[0.2em] uppercase transition-colors relative',
      'after:absolute after:bottom-[-4px] after:left-0 after:h-[1px] after:bg-gold after:transition-all',
      pathname === href
        ? 'text-[#1e0c10] dark:text-[#fdf6f0] after:w-full'
        : 'text-black/55 dark:text-white/55 hover:text-[#1e0c10] dark:hover:text-[#fdf6f0] after:w-0 hover:after:w-full',
    ].join(' ')

  return (
    <>
      <nav
        ref={navRef}
        className="site-nav fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-8 md:px-16 py-5"
        style={{ opacity: 0 }}
      >
        {/* Logo */}
        <Link
          href="/"
          className="font-whisper text-3xl grad-text relative z-10 py-1 leading-[1.3] overflow-visible block"
          style={{ fontFamily: 'HelloWhisper, cursive' }}
        >
          Take It Easy
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 relative z-10">
          {links.map(l => (
            <li key={l.href}>
              <Link href={l.href} className={linkCls(l.href)} onClick={() => setOpen(false)}>{l.label}</Link>
            </li>
          ))}
          <li>
            <Link
              href={isHome ? '#order' : '/#order'}
              className="font-body text-[0.76rem] tracking-[0.15em] uppercase px-5 py-2 rounded-full border border-black/20 dark:border-white/20 text-[#1e0c10] dark:text-[#fdf6f0] hover:bg-rose hover:border-rose hover:text-white transition-all cursor-none"
              onClick={() => setOpen(false)}
            >
              Order Now
            </Link>
          </li>
          <li className="relative z-10">
            <ThemeToggle />
          </li>
        </ul>

        {/* Mobile: toggle + hamburger */}
        <div className="md:hidden flex items-center gap-3 relative z-10">
          <ThemeToggle />
          <button
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
            className="flex flex-col gap-[5px] p-1 bg-transparent border-none cursor-none"
          >
            {[0,1,2].map(n => (
              <span key={n} className={[
                'block w-6 h-[1.5px] rounded-sm transition-all duration-300 bg-[#1e0c10] dark:bg-[#fdf6f0]',
                open && n===0 ? 'rotate-45 translate-y-[6.5px]' : '',
                open && n===1 ? 'opacity-0' : '',
                open && n===2 ? '-rotate-45 -translate-y-[6.5px]' : '',
              ].join(' ')}/>
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div className="fixed inset-0 z-[999] flex flex-col items-center justify-center gap-8 bg-[#fdf8f2]/97 dark:bg-[#0d0a0b]/97 backdrop-blur-2xl">
          {links.map(l => (
            <Link key={l.href} href={l.href}
              className="font-display text-4xl italic text-[#1e0c10] dark:text-[#fdf6f0] hover:text-rose dark:hover:text-blush transition-colors"
              onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link
            href={isHome ? '#order' : '/#order'}
            className="mt-4 bg-rose text-white font-body font-semibold text-sm tracking-widest uppercase px-10 py-4 rounded-full cursor-none"
            onClick={() => setOpen(false)}
          >
            Order Now
          </Link>
        </div>
      )}
    </>
  )
}
