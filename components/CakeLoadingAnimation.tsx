'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'

export default function Loading() {
  const containerRef = useRef<HTMLDivElement>(null)
  const cakeRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Fake progress loading simulation
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 15) + 5;
      if (currentProgress > 100) currentProgress = 100;
      setProgress(currentProgress);
      if (currentProgress === 100) clearInterval(interval);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      
      // Cake dramatic drop-in bouncy animation
      tl.fromTo(cakeRef.current, 
        { y: -150, opacity: 0, scale: 0.5 },
        { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'bounce.out(1, 0.4)' }
      )
      
      // Subtle continuous floating
      gsap.to(cakeRef.current, {
        y: -15,
        rotation: 2,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.2
      })
      
      // Progress bar and text fade in
      tl.fromTo([progressRef.current, textRef.current],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power2.out' },
        '-=0.6'
      )
      
      // Gentle text pulsing
      gsap.to('.pulse-text', {
        opacity: 0.6,
        duration: 1.2,
        yoyo: true,
        repeat: -1,
        ease: 'power1.inOut'
      })

    }, containerRef)
    
    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="w-full h-screen bg-transparent flex flex-col items-center justify-center overflow-hidden font-sans relative">
      
      {/* Container for the provided cake.svg */}
      <div 
        ref={cakeRef}
        className="relative z-10 w-[200px] h-[250px] md:w-[280px] md:h-[350px] drop-shadow-[0_20px_35px_rgba(251,146,60,0.3)] flex items-center justify-center"
      >
        <Image
          src="/cake.svg"
          alt="Loading Cake"
          fill
          priority
          className="object-contain"
        />
      </div>

      {/* Loading Progress Section matching exactly what you had in your screenshot */}
      <div className="flex flex-col items-center mt-10 w-full max-w-[280px] px-6">
        
        {/* Animated Gradient Progress Bar */}
        <div ref={progressRef} className="w-full h-[3px] bg-neutral-500/20 rounded-full overflow-hidden mb-6 shadow-sm relative">
           <div 
             className="h-full bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-300 transition-all duration-300 ease-out relative"
             style={{ width: `${progress}%` }}
           >
             {/* Glow head on the progress bar */}
             <div className="absolute right-0 top-0 bottom-0 w-[20px] bg-white opacity-80 blur-[2px]"></div>
           </div>
        </div>

        {/* Loading Text and Percentage */}
        <div ref={textRef} className="flex flex-col items-center gap-1.5">
          <div className="text-orange-300/90 font-light text-xl tracking-[0.1em] drop-shadow-md">
            {progress}.0 %
          </div>
          <div className="pulse-text text-orange-200 text-[10px] tracking-[0.4em] font-medium uppercase mt-2">
            Loading Magic
          </div>
        </div>
        
      </div>
    </div>
  )
}
