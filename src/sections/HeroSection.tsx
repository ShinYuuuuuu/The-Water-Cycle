'use client'

import { SectionWrapper } from '../components/SectionWrapper/SectionWrapper'

export function HeroSection() {
  return (
    <SectionWrapper id="hero">
      <div className="hero-content">
        <h1 className="hero-title">The Journey of Water</h1>
        <p className="hero-subtitle">An immersive exploration of the water cycle</p>
      </div>
    </SectionWrapper>
  )
}
