'use client'

import './Navbar.css'

const SECTIONS = [
  { id: 'hero', label: 'Start' },
  { id: 'introduction', label: 'Intro' },
  { id: 'overview', label: 'Overview' },
  { id: 'evaporation', label: 'Evaporation' },
  { id: 'condensation', label: 'Condensation' },
  { id: 'precipitation', label: 'Precipitation' },
  { id: 'collection', label: 'Collection' },
  { id: 'infiltration', label: 'Infiltration' },
  { id: 'groundwater-flow', label: 'Groundwater' },
  { id: 'transpiration', label: 'Transpiration' },
  { id: 'complete-cycle', label: 'Complete Cycle' },
  { id: 'importance', label: 'Importance' },
  { id: 'climate-change', label: 'Climate' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'credits', label: 'Credits' },
  { id: 'end', label: 'End' },
]

export function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-inner">
        <a href="#hero" className="navbar-logo">
          <span className="navbar-logo-icon">💧</span>
          <span className="navbar-logo-text">Water Cycle</span>
        </a>
        <ul className="navbar-links">
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="navbar-link">
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
