'use client'

import './ProgressIndicator.css'

const SECTIONS = [
  'hero',
  'introduction',
  'overview',
  'evaporation',
  'condensation',
  'precipitation',
  'collection',
  'infiltration',
  'groundwater-flow',
  'transpiration',
  'complete-cycle',
  'importance',
  'climate-change',
  'quiz',
  'credits',
  'end',
]

export function ProgressIndicator() {
  return (
    <div className="progress-indicator" aria-label="Reading progress">
      <div className="progress-track">
        {SECTIONS.map((section, index) => (
          <a
            key={section}
            href={`#${section}`}
            className={`progress-dot ${index === 0 ? 'active' : ''}`}
            aria-label={`Go to ${section.replace(/-/g, ' ')}`}
            data-section={section}
          />
        ))}
      </div>
    </div>
  )
}
