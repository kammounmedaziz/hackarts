import React, { useState } from 'react'
import LoadingScreen from './components/LoadingScreen'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import About from './components/About'
import ThemeSection from './components/ThemeSection'
import Schedule from './components/Schedule'
import Venue from './components/Venue'
import Registration from './components/Registration'
import Sponsors from './components/Sponsors'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />
  }

  return (
    <div className="min-h-screen">
      <NavBar />
      <main>
        <Hero />
        <About />
        <ThemeSection />
        <Schedule />
        <Venue />
        <Registration />
        <Sponsors />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
