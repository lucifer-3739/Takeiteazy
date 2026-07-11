'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { allCakes, categoryMeta, type Cake } from '@/lib/cakes-data'
import Navbar from '@/components/Navbar'

gsap.registerPlugin(ScrollTrigger)

type Category = 'celebration' | 'wedding' | 'seasonal' | 'vegan'
type SortKey  = 'default' | 'price-asc' | 'price-desc'

const badgeStyle: Record<string,string> = {
  popular:  'bg-gold/90 text-yellow-900',
  new:      'bg-mint/90 text-emerald-900',
  seasonal: 'bg-lavender/90 text-purple-900',
}
const badgeLabel: Record<string,string> = { popular:'🔥 Popular', new:'✨ New', seasonal:'🌸 Seasonal', vegan:'🌿 Vegan' }

/* ── Modal ─────────────────────────────────────────────────────── */
function CakeModal({ cake, onClose }: { cake: Cake; onClose: () => void }) {
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.fromTo(boxRef.current,
      { opacity:0, scale:0.9, y:30 },
      { opacity:1, scale:1,   y:0,  duration:0.4, ease:'back.out(1.4)' }
    )
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  },[])

  const close = () => gsap.to(boxRef.current,{ opacity:0, scale:0.9, y:20, duration:0.25, ease:'power2.in', onComplete:onClose })

  return (
    <div
      className="fixed inset-0 z-[5000] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xl overflow-y-auto"
      onClick={e => e.target===e.currentTarget && close()}
    >
      <div ref={boxRef} className="relative w-full max-w-lg rounded-3xl overflow-hidden border border-black/10 dark:border-rose/15 bg-white dark:bg-[#150c11] shadow-2xl">
        {/* close */}
        <button onClick={close}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full border border-black/10 dark:border-white/10 bg-white/60 dark:bg-black/40 text-[#1e0c10] dark:text-[#fdf6f0] text-sm flex items-center justify-center hover:bg-rose hover:border-rose hover:text-white transition-all cursor-none">
          ✕
        </button>
        {/* hero */}
        <div className="aspect-video flex items-center justify-center text-[7rem]" style={{background:cake.bg}}>
          {cake.emoji}
        </div>
        {/* body */}
        <div className="p-8 flex flex-col gap-4">
          {cake.badge && (
            <span className={`self-start text-[0.68rem] font-body font-semibold tracking-wider uppercase px-3 py-1 rounded-full ${badgeStyle[cake.badge]}`}>
              {badgeLabel[cake.badge]}
            </span>
          )}
          <h2 className="font-display font-bold text-3xl text-[#1e0c10] dark:text-[#fdf6f0]">{cake.name}</h2>
          <p className="font-body text-sm text-black/65 dark:text-white/65 leading-relaxed">{cake.detail}</p>
          <div className="flex gap-2 flex-wrap">
            {[`🍽 Serves ${cake.serves}`, `⏱ ${cake.prepTime} notice`].map(chip=>(
              <span key={chip} className="font-body text-xs px-3 py-1.5 rounded-full border border-black/8 dark:border-white/8 text-black/60 dark:text-white/60">{chip}</span>
            ))}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-body text-xs text-black/35 dark:text-white/35">Contains:</span>
            {cake.allergens.map(a=>(
              <span key={a} className="font-body text-[0.68rem] px-2 py-0.5 rounded bg-gold/8 border border-gold/18 text-gold/90 dark:text-gold">{a}</span>
            ))}
          </div>
          <div className="flex items-center justify-between flex-wrap gap-4 pt-2 border-t border-black/6 dark:border-white/6 mt-2">
            <span className="font-display font-bold text-3xl grad-text">{cake.price}</span>
            <Link href="/#order" onClick={close}
              className="bg-rose hover:bg-rose/80 text-white font-body font-semibold text-sm tracking-widest uppercase px-7 py-3 rounded-full transition-all cursor-none">
              Order This Cake →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── CategoryPage ──────────────────────────────────────────────── */
export default function CategoryPage({ category }: { category: Category }) {
  const meta  = categoryMeta[category]
  const cakes = allCakes.filter(c => c.category.includes(category))
  const [sort, setSort]           = useState<SortKey>('default')
  const [selected, setSelected]   = useState<Cake | null>(null)
  const cursorDotRef  = useRef<HTMLDivElement>(null)
  const cursorRingRef = useRef<HTMLDivElement>(null)

  const sorted = [...cakes].sort((a,b)=>{
    const pa = parseInt(a.price.replace(/[^\d]/g,''))
    const pb = parseInt(b.price.replace(/[^\d]/g,''))
    if (sort==='price-asc')  return pa-pb
    if (sort==='price-desc') return pb-pa
    return 0
  })

  useEffect(()=>{
    /* cursor */
    const dot = cursorDotRef.current, ring = cursorRingRef.current
    let mx=0,my=0,rx=0,ry=0
    const onMove=(e:MouseEvent)=>{ mx=e.clientX; my=e.clientY; gsap.to(dot,{x:mx,y:my,duration:0.05}) }
    window.addEventListener('mousemove',onMove)
    const tick=()=>{ rx+=(mx-rx)*0.12; ry+=(my-ry)*0.12; gsap.set(ring,{x:rx,y:ry}); requestAnimationFrame(tick) }
    tick()
    const on=()=>ring?.classList.add('hover'), off=()=>ring?.classList.remove('hover')
    document.querySelectorAll('a,button,.cat-card').forEach(el=>{ el.addEventListener('mouseenter',on); el.addEventListener('mouseleave',off) })

    /* hero entrance */
    const tl = gsap.timeline()
    tl.fromTo('.cat-breadcrumb',{opacity:0},{opacity:1,duration:0.4},0.1)
      .fromTo('.cat-eyebrow',{opacity:0,y:20},{opacity:1,y:0,duration:0.6,ease:'power3.out'},0.2)
      .fromTo('.cat-title',{opacity:0,y:40},{opacity:1,y:0,duration:0.8,ease:'power3.out'},0.35)
      .fromTo('.cat-sub',{opacity:0,y:20},{opacity:1,y:0,duration:0.6,ease:'power3.out'},0.5)
      .fromTo('.cat-hero-emoji',{opacity:0,scale:0.5},{opacity:1,scale:1,duration:0.8,ease:'back.out(1.7)'},0.3)
      .fromTo('.sort-bar',{opacity:0,y:16},{opacity:1,y:0,duration:0.5,ease:'power2.out'},0.7)

    /* card reveals */
    document.querySelectorAll<HTMLElement>('.cat-card').forEach((el,i)=>{
      gsap.fromTo(el,{opacity:0,y:60,scale:0.96},{
        opacity:1,y:0,scale:1,duration:0.6,ease:'power3.out',delay:i*0.07,
        scrollTrigger:{trigger:el,start:'top 90%',toggleActions:'play none none none'}
      })
    })
    gsap.to('.cat-hero-emoji',{y:-16,duration:3,ease:'sine.inOut',yoyo:true,repeat:-1})

    return ()=>{ window.removeEventListener('mousemove',onMove); ScrollTrigger.getAll().forEach(t=>t.kill()) }
  },[])

  return (
    <>
      <div ref={cursorDotRef}  className="cursor-dot"/>
      <div ref={cursorRingRef} className="cursor-ring"/>
      <Navbar/>

      {/* ── Category Hero ── */}
      <div className="relative min-h-[55vh] flex items-center overflow-hidden pt-32 pb-16 px-6"
        style={{background:meta.grad}}>
        {/* glow orb */}
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[100px] opacity-35 pointer-events-none"
          style={{background:`radial-gradient(circle,${meta.accent},transparent)`}}/>

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 items-center">
          <div className="flex flex-col gap-4">
            {/* Breadcrumb */}
            <div className="cat-breadcrumb flex items-center gap-2 font-body text-xs text-black/35 dark:text-white/35 tracking-wider" style={{opacity:0}}>
              <Link href="/" className="hover:text-black/60 dark:hover:text-white/60 transition-colors">Home</Link>
              <span>/</span><span>Menu</span><span>/</span>
              <span style={{color:meta.color}}>{meta.title}</span>
            </div>
            <span className="cat-eyebrow font-body text-xs tracking-[0.4em] uppercase" style={{color:meta.color, opacity:0}}>
              ✦ {meta.subtitle}
            </span>
            <h1 className="cat-title font-display font-bold leading-tight text-[#1e0c10] dark:text-[#fdf6f0]"
              style={{fontSize:'clamp(2.8rem,6vw,5.5rem)', opacity:0}}>
              {meta.title.split(' ')[0]}{' '}
              <span style={{
                background:`linear-gradient(135deg,${meta.color},#f0c060)`,
                WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text'
              }}>
                {meta.title.split(' ').slice(1).join(' ')}
              </span>
            </h1>
            <p className="cat-sub font-body text-lg text-black/58 dark:text-white/55 max-w-xl leading-relaxed" style={{opacity:0}}>
              {meta.description}
            </p>
          </div>
          <div className="hidden lg:flex relative items-center justify-center">
            <div className="absolute w-52 h-52 rounded-full blur-[50px]" style={{background:`radial-gradient(circle,${meta.accent},transparent)`}}/>
            <span className="cat-hero-emoji text-[9rem] leading-none relative z-10" style={{opacity:0}}>{meta.emoji}</span>
          </div>
        </div>
      </div>

      {/* ── Grid Section ── */}
      <div className="px-6 py-10 pb-20 bg-[#fdf8f2] dark:bg-[#0d0a0b] min-h-[60vh]">
        <div className="max-w-7xl mx-auto">
          {/* Sort bar */}
          <div className="sort-bar flex items-center gap-2 flex-wrap mb-10" style={{opacity:0}}>
            <span className="font-body text-xs tracking-[0.15em] uppercase text-black/40 dark:text-white/40 mr-1">Sort by:</span>
            {([['default','Featured'],['price-asc','Price ↑'],['price-desc','Price ↓']] as [SortKey,string][]).map(([key,label])=>(
              <button key={key} onClick={()=>setSort(key)} className={[
                'font-body text-xs tracking-[0.1em] uppercase px-4 py-1.5 rounded-full border transition-all cursor-none',
                sort===key
                  ? 'border-rose/40 bg-rose/10 dark:bg-rose/15 text-rose'
                  : 'border-black/12 dark:border-white/10 text-black/50 dark:text-white/50 hover:border-black/25 dark:hover:border-white/25 hover:text-[#1e0c10] dark:hover:text-[#fdf6f0]',
              ].join(' ')}>{label}</button>
            ))}
            <span className="ml-auto font-body text-xs text-black/30 dark:text-white/30">{sorted.length} cakes</span>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sorted.map(cake=>(
              <div key={cake.id} onClick={()=>setSelected(cake)}
                className="cat-card group relative rounded-3xl border border-black/8 dark:border-white/7 bg-white/90 dark:bg-white/4 overflow-hidden hover:-translate-y-2 transition-transform duration-400 card-shimmer cursor-none">
                <div className="aspect-[4/3] flex items-center justify-center text-[5rem] relative" style={{background:cake.bg}}>
                  {cake.emoji}
                  {cake.badge && (
                    <span className={`absolute top-3 right-3 text-[0.68rem] font-body font-semibold tracking-wider uppercase px-3 py-1 rounded-full ${badgeStyle[cake.badge]}`}>
                      {badgeLabel[cake.badge]}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex gap-3 mb-2 font-body text-xs text-black/35 dark:text-white/35">
                    <span>🍽 {cake.serves}</span><span>⏱ {cake.prepTime}</span>
                  </div>
                  <div className="font-display text-xl font-semibold text-[#1e0c10] dark:text-[#fdf6f0] mb-2">{cake.name}</div>
                  <div className="font-body text-sm text-black/55 dark:text-white/55 leading-relaxed mb-5">{cake.desc}</div>
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-2xl grad-text">{cake.price}</span>
                    <span className="w-9 h-9 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center text-base text-[#1e0c10] dark:text-[#fdf6f0] group-hover:bg-rose group-hover:border-rose group-hover:text-white transition-all">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 p-8 rounded-3xl border border-black/7 dark:border-white/6 bg-white/70 dark:bg-white/3">
            <p className="font-body text-base text-black/60 dark:text-white/60 leading-relaxed">
              Can&apos;t find what you&apos;re looking for? We do fully <strong className="text-[#1e0c10] dark:text-[#fdf6f0]">custom cakes</strong> too.
            </p>
            <Link href="/#order"
              className="shrink-0 bg-rose hover:bg-rose/80 text-white font-body font-semibold text-sm tracking-widest uppercase px-7 py-3 rounded-full transition-all cursor-none whitespace-nowrap">
              Request Custom Cake
            </Link>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selected && <CakeModal cake={selected} onClose={()=>setSelected(null)}/>}

      {/* Footer strip */}
      <div className="px-8 py-4 bg-[#f7ede6] dark:bg-[#080608] border-t border-black/6 dark:border-white/4 flex items-center gap-4 flex-wrap font-body text-xs text-black/30 dark:text-white/25">
        <span>© {new Date().getFullYear()} Take It Easy Patisserie</span>
        <span>·</span>
        <Link href="/" className="text-black/50 dark:text-white/40 hover:text-[#1e0c10] dark:hover:text-[#fdf6f0] transition-colors">Back Home</Link>
        <span>·</span>
        <Link href="/#order" className="text-black/50 dark:text-white/40 hover:text-[#1e0c10] dark:hover:text-[#fdf6f0] transition-colors">Place an Order</Link>
      </div>
    </>
  )
}
