'use client'

import { useEffect } from 'react'
import { Navbar } from './components/Navbar/Navbar'
import { ProgressIndicator } from './components/ProgressIndicator/ProgressIndicator'
import { useScrollAnimation } from './hooks/useScrollAnimation'
import {
  HeroSection,
  IntroductionSection,
  OverviewSection,
  EvaporationSection,
  CondensationSection,
  PrecipitationSection,
  CollectionSection,
  InfiltrationSection,
  GroundwaterFlowSection,
  TranspirationSection,
  CompleteCycleSection,
  ImportanceSection,
  ClimateChangeSection,
  QuizSection,
  CreditsSection,
  EndSection,
} from './sections'

function ScrollContainer() {
  return (
    <main className="scroll-container" id="main-scroll">
      <HeroSection />
      <IntroductionSection />
      <OverviewSection />
      <EvaporationSection />
      <CondensationSection />
      <PrecipitationSection />
      <CollectionSection />
      <InfiltrationSection />
      <GroundwaterFlowSection />
      <TranspirationSection />
      <CompleteCycleSection />
      <ImportanceSection />
      <ClimateChangeSection />
      <QuizSection />
      <CreditsSection />
      <EndSection />
    </main>
  )
}

function App() {
  useScrollAnimation()

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="app">
      <Navbar />
      <ProgressIndicator />
      <ScrollContainer />
    </div>
  )
}

export default App
