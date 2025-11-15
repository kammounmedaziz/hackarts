import React, { useEffect, useState } from 'react'

// Simple typing effect for magical entrance animation
function useTyping(text, speed = 80) {
  const [display, setDisplay] = useState('')
  useEffect(() => {
    let i = 0
    const id = setInterval(() => {
      setDisplay((d) => d + text[i])
      i++
      if (i >= text.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [text, speed])
  return display
}

export default function Hero() {
  const title = 'HackArts'
  const typed = useTyping(title, 120)

  return (
    <section id="home" className="min-h-screen flex items-center relative pt-16 overflow-hidden" aria-label="Hero section">
      <div className="absolute inset-0 bg-gradient-radial from-white/5 via-transparent to-transparent opacity-30" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(230,192,154,0.06),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(230,192,154,0.03),transparent_40%)]" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-5xl md:text-7xl text-gold tracking-wider mb-4" aria-live="polite">
          <span className="inline-block">{typed}</span>
          <span className="inline-block w-1.5 h-9 md:h-12 bg-gold ml-2 animate-blink" />
        </h1>
        <p className="text-xl md:text-2xl text-gray-200/90 mb-2">Where creativity meets magic</p>
        <p className="text-gold/85 mb-8">October 31 - November 2, 2026 • Hogwarts Castle (Silhouette)</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#registration" className="px-6 py-3 bg-gradient-to-r from-gold to-[#f5e6c9] text-gray-900 font-bold rounded-lg hover:shadow-xl hover:shadow-gold/20 transition-all duration-300 transform hover:-translate-y-1">
            Register
          </a>
          <a href="#theme" className="px-6 py-3 border border-white/10 text-gray-100 rounded-lg hover:border-gold/50 hover:bg-white/5 transition-all duration-300">
            Learn the Theme
          </a>
        </div>
      </div>
    </section>
  )
}
