'use client'

import type { ReactNode } from 'react'
import './SectionWrapper.css'

interface SectionWrapperProps {
  id: string
  children: ReactNode
  className?: string
}

export function SectionWrapper({ id, children, className = '' }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`section-wrapper ${className}`}
      aria-label={id.replace(/-/g, ' ')}
    >
      <div className="section-background" aria-hidden="true" />
      <div className="section-animation-layer" aria-hidden="true" />
      <div className="section-content-layer">
        {children}
      </div>
      <div className="section-interaction-layer" aria-hidden="true" />
    </section>
  )
}
