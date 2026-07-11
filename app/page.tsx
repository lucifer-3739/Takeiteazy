'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '@/components/Navbar'

gsap.registerPlugin(ScrollTrigger)

/* ── Data ──────────────────────────────────────────────────────── */
const previewCakes = [
  { emoji: '🎂', name: 'Velvet Dream', desc: 'Red velvet layers kissed with cream cheese frosting & edible rose petals.', price: '₹2,499', badge: 'popular', href: '/menu/celebration', bg: 'from-rose/20 to-caramel/10' },
  { emoji: '🍰', name: 'Cloud Nine', desc: 'Airy Japanese cheesecake with yuzu curd and toasted meringue topping.', price: '₹2,099', badge: 'new', href: '/menu/vegan', bg: 'from-mint/20 to-lavender/10' },
  { emoji: '🎁', name: 'Golden Affair', desc: 'Salted caramel opera layers with dark chocolate ganache and gold leaf.', price: '₹8,999', badge: 'popular', href: '/menu/wedding', bg: 'from-gold/20 to-caramel/10' },
  { emoji: '🌸', name: 'Sakura Bliss', desc: 'Cherry blossom sponge with matcha chantilly and preserved sakura.', price: '₹2,299', badge: 'seasonal', href: '/menu/seasonal', bg: 'from-lavender/20 to-blush/10' },
  { emoji: '🍫', name: 'Midnight Noir', desc: 'Triple chocolate torte with espresso syrup and dark cocoa mirror glaze.', price: '₹2,799', badge: null, href: '/menu/celebration', bg: 'from-mocha/30 to-dark/20' },
  { emoji: '🍋', name: 'Citrus Sunbeam', desc: 'Lemon curd cake with candied citrus peel and vanilla mascarpone.', price: '₹1,999', badge: 'new', href: '/menu/celebration', bg: 'from-gold/15 to-mint/10' },
]

const processSteps = [
  { icon: '🌾', title: 'Premium Ingredients', desc: 'We source the finest organic flour, French butter, and seasonal fruits daily.' },
  { icon: '🎨', title: 'Artisan Design', desc: 'Each cake is hand-crafted with a unique design tailored to your occasion.' },
  { icon: '🔥', title: 'Baked Fresh', desc: 'Every order is baked freshly for you, never frozen and always straight from our oven.' },
  { icon: '🚀', title: 'Swift Delivery', desc: 'Temperature-controlled delivery ensures your cake arrives in perfect form.' },
]

const testimonials = [
  { avatar: '👩', name: 'Sophia Laurent', role: 'Bride, June 2024', stars: 5, text: '"Our wedding cake was an absolute showstopper. Guests could not stop talking about how heavenly each bite tasted."' },
  { avatar: '👨', name: 'Marcus Chen', role: 'Corporate Events Manager', stars: 5, text: '"We\'ve ordered from Take It Easy for every major event. The presentation is impeccable and flavors consistently divine."' },
  { avatar: '👩‍🦰', name: 'Isabelle Fontaine', role: 'Food Blogger', stars: 5, text: '"Photographed over 200 cakes. This bakery sits at an entirely different level, showcasing genuine artistry in every layer."' },
]

const badgeStyle: Record<string, string> = {
  popular: 'bg-gold/90 text-yellow-900',
  new: 'bg-mint/90 text-emerald-900',
  seasonal: 'bg-lavender/90 text-purple-900',
}
const badgeLabel: Record<string, string> = { popular: '🔥 Popular', new: '✨ New', seasonal: '🌸 Seasonal', vegan: '🌿 Vegan' }

/* ── Loader SVG ────────────────────────────────────────────────── */
function CakeSVG() {
  return (
    <div className="relative z-10 w-[180px] h-[220px] md:w-[220px] md:h-[260px] flex items-center justify-center cake-container">
      <Image src="/cake.svg" alt="Loading Cake" fill priority className="object-contain filter drop-shadow-[0_15px_25px_rgba(251,146,60,0.25)]" />
    </div>
  )
}

/* ── Order Form ────────────────────────────────────────────────── */
function OrderForm() {
  const [form, setForm] = useState({ fname: '', lname: '', email: '', phone: '', cakeType: 'Wedding Cake', date: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errMsg, setErrMsg] = useState('')

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setStatus('loading'); setErrMsg('')
    try {
      const res = await fetch('/api/order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await res.json()
      if (res.ok) { setStatus('success'); setForm({ fname: '', lname: '', email: '', phone: '', cakeType: 'Wedding Cake', date: '', message: '' }) }
      else { setStatus('error'); setErrMsg(data.error || 'Something went wrong.') }
    } catch { setStatus('error'); setErrMsg('Network error. Please try again.') }
  }

  const inputCls = 'w-full rounded-xl px-4 py-3 text-sm outline-none border bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 text-[#1e0c10] dark:text-[#fdf6f0] placeholder-black/30 dark:placeholder-white/30 focus:border-rose/50 focus:ring-2 focus:ring-rose/8 transition-colors font-body'

  if (status === 'success') return (
    <div className="rounded-3xl border border-black/8 dark:border-white/7 bg-white/70 dark:bg-white/3 p-16 text-center backdrop-blur-sm">
      <div className="text-6xl mb-6">🎉</div>
      <h3 className="font-display text-3xl text-[#1e0c10] dark:text-[#fdf6f0] mb-4">Order Received!</h3>
      <p className="font-body text-black/60 dark:text-white/60 leading-relaxed mb-8">
        Thank you, <strong className="text-rose">{form.fname || 'there'}</strong>! We&apos;ve sent a confirmation to your email. Our team will reach out within 2 hours.
        <br /><strong className="text-rose">Please remember:</strong> Your cake will require at least 6 hours of preparation time.
      </p>
      <button onClick={() => setStatus('idle')} className="bg-rose hover:bg-rose/80 text-white font-body font-semibold text-sm tracking-widest uppercase px-8 py-3.5 rounded-full transition-all cursor-none">
        Place Another Order
      </button>
    </div>
  )

  return (
    <form onSubmit={submit} className="rounded-3xl border border-black/8 dark:border-white/7 bg-white/70 dark:bg-white/3 p-8 md:p-12 flex flex-col gap-5 backdrop-blur-sm">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label className="font-body text-xs tracking-widest uppercase text-black/50 dark:text-white/50">First Name</label>
          <input className={inputCls} name="fname" placeholder="Élise" value={form.fname} onChange={set} required />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-body text-xs tracking-widest uppercase text-black/50 dark:text-white/50">Last Name</label>
          <input className={inputCls} name="lname" placeholder="Moreau" value={form.lname} onChange={set} required />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label className="font-body text-xs tracking-widest uppercase text-black/50 dark:text-white/50">Email</label>
          <input className={inputCls} name="email" type="email" placeholder="hello@example.com" value={form.email} onChange={set} required />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-body text-xs tracking-widest uppercase text-black/50 dark:text-white/50">Phone</label>
          <input className={inputCls} name="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={set} />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label className="font-body text-xs tracking-widest uppercase text-black/50 dark:text-white/50">Cake Type</label>
          <select className={inputCls} name="cakeType" value={form.cakeType} onChange={set}>
            {['Wedding Cake', 'Birthday Cake', 'Celebration Cake', 'Seasonal Special', 'Vegan Cake', 'Custom Design'].map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-body text-xs tracking-widest uppercase text-black/50 dark:text-white/50">Event Date</label>
          <input className={inputCls} name="date" type="date" value={form.date} onChange={set} />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label className="font-body text-xs tracking-widest uppercase text-black/50 dark:text-white/50">Special Notes</label>
        <textarea className={`${inputCls} min-h-[120px] resize-y`} name="message" value={form.message} onChange={set}
          placeholder="Describe your vision, flavour preferences, allergies, share inspo links…" />
      </div>

      {status === 'error' && (
        <div className="rounded-xl border border-rose/30 bg-rose/8 px-4 py-3 text-sm font-body text-rose">
          ⚠ {errMsg}
        </div>
      )}

      <button type="submit" disabled={status === 'loading'}
        className="mt-2 w-full py-4 rounded-full bg-linear-to-r from-rose to-caramel text-white font-body font-semibold text-sm tracking-widest uppercase hover:-translate-y-0.5 hover:shadow-xl hover:shadow-rose/30 transition-all disabled:opacity-60 cursor-none">
        {status === 'loading' ? 'Sending…' : 'Send My Order Request ✦'}
      </button>
    </form>
  )
}

/* ── Main Page ─────────────────────────────────────────────────── */
export default function Page() {
  const loaderRef = useRef<HTMLDivElement>(null)
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const cursorRingRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    /* cursor */
    const dot = cursorDotRef.current, ring = cursorRingRef.current
    let mx = 0, my = 0, rx = 0, ry = 0
    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; gsap.to(dot, { x: mx, y: my, duration: 0.05 }) }
    window.addEventListener('mousemove', onMove)
    const tick = () => { rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12; gsap.set(ring, { x: rx, y: ry }); requestAnimationFrame(tick) }
    tick()
    const on = () => ring?.classList.add('hover')
    const off = () => ring?.classList.remove('hover')
    document.querySelectorAll('a,button,.cake-card').forEach(el => { el.addEventListener('mouseenter', on); el.addEventListener('mouseleave', off) })

    /* premium loader → page entrance */
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      tl.set('.cake-container', { opacity: 0, scale: 0.5, y: -50 })
        .set('.brand-loader-title', { opacity: 0, y: 15 })
        .set('.loading-bar-wrap', { opacity: 0 })
        .set('.loading-percent', { opacity: 0 })

        .fromTo('.loader-glass', { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 1, ease: 'expo.out' }, 0)
        .to('.brand-loader-title', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.2)
        .to('.cake-container', { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'bounce.out(1, 0.4)' }, 0.5)
        .to(['.loading-bar-wrap', '.loading-percent'], { opacity: 1, duration: 0.5 }, 0.6)
        .to('.loading-bar', { width: '100%', duration: 1.6, ease: 'power2.inOut' }, 0.6)
        .to({ val: 0 }, {
          val: 100, duration: 1.6, ease: 'power2.inOut',
          onUpdate: function () { const el = document.querySelector('.loading-percent'); if (el) el.textContent = Math.round((this.targets()[0] as { val: number }).val) + '%' }
        }, 0.6)
        // Exquisite exit animation
        .to('.loader-glass', { opacity: 0, scale: 1.05, duration: 0.6, ease: 'power3.in', delay: 0.4 })
        .to('#loader', {
          yPercent: -100,
          duration: 1.2,
          ease: 'expo.inOut',
          onComplete: () => { if (loaderRef.current) loaderRef.current.style.display = 'none' }
        }, "-=0.3")
        // Page entrance
        .fromTo('.hero-eyebrow', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
        .fromTo('.hero-heading', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, '-=0.8')
        .fromTo('.hero-sub', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.9')
        .fromTo('.hero-actions', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.8')
        .fromTo('.hero-stats', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.8')
        .fromTo('.hero-visual', { opacity: 0, scale: 0.95, filter: 'blur(10px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.2, ease: 'expo.out' }, '-=1')
    })

    /* scroll reveals */
    document.querySelectorAll<HTMLElement>('.js-reveal').forEach(el => {
      gsap.fromTo(el, { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 86%', toggleActions: 'play none none none' }
      })
    })
    document.querySelectorAll<HTMLElement>('.cake-card').forEach((el, i) => {
      gsap.fromTo(el, { opacity: 0, y: 60, scale: 0.96 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.65, ease: 'power3.out', delay: i * 0.08,
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
      })
    })
    document.querySelectorAll<HTMLElement>('.process-step').forEach((el, i) => {
      gsap.fromTo(el, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: i * 0.15,
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      })
    })
    document.querySelectorAll<HTMLElement>('.testimonial-card').forEach((el, i) => {
      gsap.fromTo(el, { opacity: 0, y: 40, rotateX: 8 }, {
        opacity: 1, y: 0, rotateX: 0, duration: 0.7, ease: 'power3.out', delay: i * 0.1,
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      })
    })

    /* floating / parallax */
    gsap.to('.hero-cake-float', { y: -18, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    gsap.to('.about-card-1', { y: -28, scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: 1.5 } })
    gsap.to('.about-card-2', { y: 28, scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: 1.5 } })

    return () => { ctx.revert(); window.removeEventListener('mousemove', onMove); ScrollTrigger.getAll().forEach(t => t.kill()) }
  }, [])

  return (
    <>
      {/* Cursors */}
      <div ref={cursorDotRef} className="cursor-dot" />
      <div ref={cursorRingRef} className="cursor-ring" />

      {/* ── Premium Loader ── */}
      <div id="loader" ref={loaderRef}>
        <div className="loader-bg" />
        <div className="loader-glass" style={{ opacity: 0, transform: 'scale(0.95)' }}>
          <div className="brand-loader-title" style={{ opacity: 0 }}>Take It Easy</div>
          <CakeSVG />
          <div className="loading-bar-wrap"><div className="loading-bar" /></div>
          <div className="loading-percent">0%</div>
        </div>
      </div>

      <Navbar />

      {/* ══════════════════ HERO ══════════════════ */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-[#fdf3f5] via-[#fde8d8] to-[#fdf3e8] dark:bg-none dark:bg-[#0d0a0b]"
        style={{ background: undefined }}>
        {/* dark hero gradient overlay */}
        <div className="absolute inset-0 hidden dark:block" style={{ background: 'linear-gradient(135deg,#1a0a10 0%,#2d0f1a 40%,#1a0a10 100%)' }} />
        {/* Orbs */}
        <div className="absolute top-[-20%] left-[-15%] w-[600px] h-[600px] rounded-full opacity-20 blur-[80px] bg-rose animate-drift-a pointer-events-none" />
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-15 blur-[80px] bg-lavender animate-drift-b pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[30%] w-[400px] h-[400px] rounded-full opacity-15 blur-[80px] bg-caramel animate-drift-c pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Text */}
          <div className="flex flex-col gap-6">
            <span className="hero-eyebrow font-body text-xs tracking-[0.4em] uppercase text-mocha dark:text-gold" style={{ opacity: 0 }}>
              ✦ artisan patisserie · est. 2025 ✦
            </span>
            <h1 className="hero-heading font-display font-bold leading-[1.05] text-[clamp(3rem,6vw,6rem)] text-[#1e0c10] dark:text-[#fdf6f0]" style={{ opacity: 0 }}>
              Where Every<br />
              <span className="grad-text">Bite Tells</span><br />
              a Story
            </h1>
            <p className="hero-sub font-body text-lg leading-relaxed text-black/60 dark:text-white/60 max-w-md" style={{ opacity: 0 }}>
              Hand-crafted cakes using heirloom recipes, the finest organic ingredients, and a touch of pure magic, thoughtfully made for moments that deserve to be remembered.
            </p>
            <div className="hero-actions flex gap-4 flex-wrap" style={{ opacity: 0 }}>
              <Link href="#menu" className="bg-rose hover:bg-rose/80 text-white font-body font-semibold text-sm tracking-widest uppercase px-8 py-4 rounded-full hover:-translate-y-0.5 hover:shadow-lg hover:shadow-rose/30 transition-all cursor-none">
                Explore Menu →
              </Link>
              <Link href="#order" className="border border-black/20 dark:border-white/20 text-[#1e0c10] dark:text-[#fdf6f0] font-body font-medium text-sm tracking-widest uppercase px-8 py-4 rounded-full hover:border-black/40 dark:hover:border-white/40 hover:bg-black/5 dark:hover:bg-white/5 transition-all cursor-none">
                Custom Order
              </Link>
            </div>
            <div className="hero-stats flex gap-8 flex-wrap" style={{ opacity: 0 }}>
              {[['2.4k+', 'Cakes Crafted'], ['98%', 'Happy Clients'], ['12', 'Signature Flavours']].map(([n, l]) => (
                <div key={l} className="flex flex-col gap-1">
                  <span className="font-display font-bold text-3xl grad-text">{n}</span>
                  <span className="font-body text-[0.72rem] tracking-[0.15em] uppercase text-black/40 dark:text-white/40">{l}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Visual */}
          <div className="hero-visual flex items-center justify-center relative" style={{ opacity: 0 }}>
            <div className="hero-cake-float relative flex items-center justify-center">
              <div className="absolute w-80 h-80 rounded-full animate-glow" style={{ background: 'radial-gradient(circle,rgba(244,165,176,0.35) 0%,transparent 70%)', filter: 'blur(40px)' }} />
              <span className="text-[13rem] leading-none select-none relative z-10">🎂</span>
              <div className="absolute top-[5%] right-[-5%] flex items-center gap-2 bg-white/80 dark:bg-black/70 backdrop-blur-lg border border-black/10 dark:border-white/10 rounded-2xl px-4 py-2.5 font-body text-xs text-[#1e0c10] dark:text-[#fdf6f0] animate-float shadow-sm">
                ⭐ <span>4.9 rating</span>
              </div>
              <div className="absolute bottom-[15%] left-[-8%] flex items-center gap-2 bg-white/80 dark:bg-black/70 backdrop-blur-lg border border-black/10 dark:border-white/10 rounded-2xl px-4 py-2.5 font-body text-xs text-[#1e0c10] dark:text-[#fdf6f0] animate-float-b shadow-sm">
                🎉 <span>Free delivery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Marquee ── */}
      <div className="h-14 bg-rose overflow-hidden flex items-center relative z-10">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, ri) =>
            ['Custom Cakes', 'Wedding Cakes', 'Birthday Cakes', 'Macarons', 'Artisan Pastries', 'Seasonal Specials'].map((item, i) => (
              <div key={`${ri}-${i}`} className="flex items-center gap-6 px-8 font-body text-[0.75rem] tracking-[0.35em] uppercase text-white">
                {item}<span className="w-1 h-1 rounded-full bg-white/40 shrink-0" />
              </div>
            ))
          )}
        </div>
      </div>

      {/* ══════════════════ MENU ══════════════════ */}
      <section id="menu" className="py-28 px-6 bg-[#fdf8f2] dark:bg-[#0d0a0b]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 js-reveal">
            <span className="font-body text-xs tracking-[0.4em] uppercase text-mocha dark:text-gold block mb-4">✦ our creations</span>
            <h2 className="font-display font-bold text-[clamp(2.4rem,5vw,4.5rem)] text-[#1e0c10] dark:text-[#fdf6f0] leading-tight">
              A Taste of <span className="grad-text">Heaven</span>
            </h2>
            <p className="font-body text-base text-black/55 dark:text-white/55 mt-4 max-w-md mx-auto leading-relaxed">
              Each cake is baked fresh for your occasion, meaning it is never a day old and always extraordinary.
            </p>
          </div>

          {/* Category tabs */}
          <div className="flex justify-center gap-2 flex-wrap mb-12 js-reveal">
            <span className="font-body text-xs tracking-[0.15em] uppercase px-5 py-2 rounded-full bg-rose text-white border border-rose cursor-none">All</span>
            {[['Celebration', '/menu/celebration'], ['Wedding', '/menu/wedding'], ['Seasonal', '/menu/seasonal'], ['Vegan', '/menu/vegan']].map(([l, h]) => (
              <Link key={h} href={h} className="font-body text-xs tracking-[0.15em] uppercase px-5 py-2 rounded-full border border-black/12 dark:border-white/10 text-black/55 dark:text-white/55 hover:bg-rose hover:border-rose hover:text-white transition-all cursor-none">{l}</Link>
            ))}
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {previewCakes.map((cake, i) => (
              <Link key={i} href={cake.href} className="cake-card group relative rounded-3xl border border-black/8 dark:border-white/7 bg-white/90 dark:bg-white/4 overflow-hidden hover:-translate-y-2 transition-transform duration-400 card-shimmer cursor-none text-decoration-none">
                {/* image area */}
                <div className={`aspect-[4/3] flex items-center justify-center bg-linear-to-br ${cake.bg} text-[5rem] relative`}>
                  {cake.badge && (
                    <span className={`absolute top-3 right-3 text-[0.68rem] font-body font-semibold tracking-wider uppercase px-3 py-1 rounded-full ${badgeStyle[cake.badge]}`}>
                      {badgeLabel[cake.badge]}
                    </span>
                  )}
                </div>
                {/* body */}
                <div className="p-6">
                  <div className="font-display text-xl font-semibold text-[#1e0c10] dark:text-[#fdf6f0] mb-2">{cake.name}</div>
                  <div className="font-body text-sm text-black/55 dark:text-white/55 leading-relaxed mb-5">{cake.desc}</div>
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-2xl grad-text">{cake.price}</span>
                    <span className="w-9 h-9 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center text-base text-[#1e0c10] dark:text-[#fdf6f0] group-hover:bg-rose group-hover:border-rose group-hover:text-white transition-all">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Browse by category */}
          <div className="text-center mt-14 js-reveal">
            <p className="font-body text-sm text-black/45 dark:text-white/45 mb-5">Browse the full collection by category:</p>
            <div className="flex gap-3 justify-center flex-wrap">
              {[['🎂 Celebration', '/menu/celebration'], ['💍 Wedding', '/menu/wedding'], ['🌸 Seasonal', '/menu/seasonal'], ['🌿 Vegan', '/menu/vegan']].map(([l, h]) => (
                <Link key={h} href={h} className="border border-black/15 dark:border-white/15 text-[#1e0c10] dark:text-[#fdf6f0] font-body text-sm tracking-wider uppercase px-6 py-3 rounded-full hover:border-rose hover:text-rose transition-all cursor-none">{l}</Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ ABOUT ══════════════════ */}
      <section id="about" className="py-28 px-6 bg-linear-to-br from-[#fff3f5] via-[#fdf8f2] to-[#fff8f0] dark:from-[#120810] dark:via-[#0d0a0b] dark:to-[#10080d]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Visual stack */}
          <div className="relative flex justify-center js-reveal">
            <div className="relative w-80 h-[440px]">
              <div className="about-card-1 absolute top-0 left-0 w-64 h-72 rounded-3xl border border-rose/20 dark:border-rose/15 bg-linear-to-br from-rose/12 to-caramel/7 flex items-center justify-center text-[5rem] shadow-lg">🎂</div>
              <div className="about-card-2 absolute bottom-0 right-0 w-52 h-56 rounded-3xl border border-lavender/20 dark:border-lavender/15 bg-linear-to-br from-lavender/12 to-mint/7 flex items-center justify-center text-[4rem] shadow-lg">👩‍🍳</div>
              <div className="absolute top-1/2 -right-8 w-14 h-14 rounded-full border-2 border-gold bg-[#fdf8f2] dark:bg-[#0d0a0b] flex items-center justify-center text-xl animate-rotate shadow-md">✦</div>
            </div>
          </div>
          {/* Text */}
          <div className="flex flex-col gap-6">
            <span className="js-reveal font-body text-xs tracking-[0.4em] uppercase text-mocha dark:text-gold">✦ our story</span>
            <h2 className="js-reveal font-display font-bold text-[clamp(2.2rem,4vw,4rem)] text-[#1e0c10] dark:text-[#fdf6f0] leading-tight">
              Baked with<br /><span className="grad-text">Love &amp; Legacy</span>
            </h2>
            <blockquote className="js-reveal font-display text-xl italic text-rose border-l-[3px] border-rose pl-5 leading-relaxed">
              &ldquo;A great cake is not just food, it&apos;s a memory you can taste.&rdquo;
            </blockquote>
            <p className="js-reveal font-body leading-relaxed text-black/60 dark:text-white/60">
              Founded in 2025 by Chef Élise Moreau, <strong className="text-[#1e0c10] dark:text-[#fdf6f0]">Take It Easy</strong> began as a tiny kitchen experiment that became the city&apos;s most beloved patisserie. Every recipe carries the soul of three generations of French bakers, reimagined with modern flair.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              {[
                { icon: '🌿', title: 'Organic Only', text: 'Certified organic flour, eggs, and dairy from local farms.' },
                { icon: '🎨', title: 'Bespoke Design', text: 'Every cake is tailored to your vision and occasion.' },
                { icon: '🏆', title: 'Award Winning', text: 'Voted Best Patisserie 3 years running by City Foodies.' },
                { icon: '♻️', title: 'Eco Packaging', text: '100% compostable, plastic-free packaging always.' },
              ].map((f) => (
                <div key={f.title} className="js-reveal flex items-start gap-3 p-4 rounded-2xl border border-black/7 dark:border-white/5 bg-white/60 dark:bg-white/3">
                  <span className="text-2xl shrink-0">{f.icon}</span>
                  <div>
                    <div className="font-body font-semibold text-sm text-[#1e0c10] dark:text-[#fdf6f0] mb-1">{f.title}</div>
                    <div className="font-body text-xs text-black/55 dark:text-white/55 leading-relaxed">{f.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ PROCESS ══════════════════ */}
      <section id="process" className="py-28 px-6 bg-[#fdf8f2] dark:bg-[#0d0a0b]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 js-reveal">
            <span className="font-body text-xs tracking-[0.4em] uppercase text-mocha dark:text-gold block mb-4">✦ how we do it</span>
            <h2 className="font-display font-bold text-[clamp(2.2rem,5vw,4rem)] text-[#1e0c10] dark:text-[#fdf6f0] leading-tight">
              From <span className="grad-text">Kitchen</span> to You
            </h2>
            <p className="font-body text-black/55 dark:text-white/55 mt-4 max-w-sm mx-auto text-base">Four meticulous steps that transform the finest ingredients into your perfect cake.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <div key={i} className="process-step flex flex-col items-center text-center gap-5 group">
                <div className="relative w-16 h-16 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center bg-[#fdf8f2] dark:bg-[#0d0a0b] z-10 text-2xl group-hover:border-rose group-hover:shadow-lg group-hover:shadow-rose/20 transition-all">
                  {step.icon}
                </div>
                <div className="font-display text-lg font-semibold text-[#1e0c10] dark:text-[#fdf6f0]">{step.title}</div>
                <div className="font-body text-sm text-black/55 dark:text-white/55 leading-relaxed">{step.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ TESTIMONIALS ══════════════════ */}
      <section id="testimonials" className="py-28 px-6 bg-linear-to-br from-[#fff3f5] to-[#fdf8f2] dark:from-[#10080d] dark:to-[#0d0a0b]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 js-reveal">
            <span className="font-body text-xs tracking-[0.4em] uppercase text-mocha dark:text-gold block mb-4">✦ kind words</span>
            <h2 className="font-display font-bold text-[clamp(2.2rem,5vw,4rem)] text-[#1e0c10] dark:text-[#fdf6f0] leading-tight">
              What Our <span className="grad-text">Guests</span> Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card flex flex-col gap-5 p-8 rounded-3xl border border-black/7 dark:border-white/6 bg-white/80 dark:bg-white/3 shadow-sm dark:shadow-none">
                <div className="flex gap-1 text-gold text-sm">{'★'.repeat(t.stars)}</div>
                <p className="font-body text-sm text-black/65 dark:text-white/65 leading-relaxed italic flex-1">{t.text}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-black/6 dark:border-white/6">
                  <div className="w-10 h-10 rounded-full bg-rose/10 border border-rose/20 flex items-center justify-center text-xl">{t.avatar}</div>
                  <div>
                    <div className="font-body font-semibold text-sm text-[#1e0c10] dark:text-[#fdf6f0]">{t.name}</div>
                    <div className="font-body text-xs text-black/45 dark:text-white/40">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ ORDER ══════════════════ */}
      <section id="order" className="py-28 px-6 bg-[#fdf8f2] dark:bg-[#0d0a0b] relative">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%,rgba(232,100,122,0.06) 0%,transparent 70%)' }} />
        <div className="max-w-2xl mx-auto relative z-10">
          <div className="text-center mb-12 js-reveal">
            <span className="font-body text-xs tracking-[0.4em] uppercase text-mocha dark:text-gold block mb-4">✦ place an order</span>
            <h2 className="font-display font-bold text-[clamp(2.2rem,5vw,4rem)] text-[#1e0c10] dark:text-[#fdf6f0] leading-tight">
              Let&apos;s Bake <span className="grad-text">Your Dream</span>
            </h2>
            <p className="font-body text-base text-black/55 dark:text-white/55 mt-4">Fill in the details and we&apos;ll get back to you within 2 hours. <br /><strong className="text-rose">Please note:</strong> Each cake takes at least 6 hours to prepare, so please order accordingly.</p>
          </div>
          <OrderForm />
        </div>
      </section>

      {/* ══════════════════ FOOTER ══════════════════ */}
      <footer className="bg-[#f7ede6] dark:bg-[#080608] border-t border-black/6 dark:border-white/4 px-6 pt-16 pb-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-black/6 dark:border-white/4">
          <div>
            <div className="font-whisper text-4xl grad-text mb-4">Take It Easy</div>
            <p className="font-body text-sm text-black/45 dark:text-white/40 leading-relaxed max-w-xs">
              Artisan patisserie crafting bespoke cakes and pastries for life&apos;s most meaningful moments since 2025.
            </p>
          </div>
          {[
            { title: 'Menu', links: ['Celebration', 'Wedding', 'Seasonal', 'Vegan'], hrefs: ['/menu/celebration', '/menu/wedding', '/menu/seasonal', '/menu/vegan'] },
            { title: 'Navigate', links: ['Home', 'About', 'Process', 'Order'], hrefs: ['/', '/', '/#process', '/#order'] },
            { title: 'Contact', links: ['hello@takeiteasycakes.com', '+91 98765 43210', 'Mon–Sat, 9am–7pm'], hrefs: ['mailto:hello@takeiteasycakes.com', 'tel:+919876543210', '#!'] },
          ].map(col => (
            <div key={col.title}>
              <div className="font-body text-xs tracking-[0.2em] uppercase text-black/30 dark:text-white/30 mb-5">{col.title}</div>
              <ul className="flex flex-col gap-3">
                {col.links.map((l, i) => (
                  <li key={l}><a href={col.hrefs[i]} className="font-body text-sm text-black/50 dark:text-white/50 hover:text-[#1e0c10] dark:hover:text-[#fdf6f0] transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-body text-xs text-black/28 dark:text-white/25">© {new Date().getFullYear()} Take It Easy Patisserie. All rights reserved.</span>
          <div className="flex gap-3">
            {['📷', '🐦', '📘', '📌'].map(icon => (
              <a key={icon} href="#!" className="w-9 h-9 rounded-full border border-black/10 dark:border-white/8 flex items-center justify-center text-sm hover:border-rose hover:bg-rose/10 transition-all">{icon}</a>
            ))}
          </div>
        </div>
      </footer>
    </>
  )
}
