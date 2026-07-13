'use client'

import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLenis } from '../hooks/useLenis'

gsap.registerPlugin(ScrollTrigger)

export function useScrollAnimation() {
  useLenis()

  useEffect(() => {
    const ctx = gsap.matchMedia()

    ctx.add('(prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.defaults({
        toggleActions: 'play none none reverse',
      })
    })

    return () => ctx.revert()
  }, [])
}
