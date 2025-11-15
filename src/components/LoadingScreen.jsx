import React, { useState, useEffect, useMemo } from 'react'
import Lightning from './Lightning'

export default function LoadingScreen({ onComplete }) {
  const [currentLine, setCurrentLine] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const [showCursor, setShowCursor] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)
  const [lightningIntensity, setLightningIntensity] = useState(0.3)

  const prophecies = [
    "When the halls awaken. When whispers call. When hidden talents dare to rise. From shadows of the past, a new test shall emerge. And the legacy of this edition shall be born. This is the hour… The Challenge returns."
  ]

  const currentProphecy = prophecies[0] // Always use the first (and only) prophecy

  // Split current prophecy into sentences - memoized to prevent re-computation
  const currentProphecySentences = useMemo(() =>
    currentProphecy.split('.').filter(sentence => sentence.trim().length > 0).map(sentence => sentence.trim() + '.'),
    [currentProphecy]
  )

  useEffect(() => {
    // Cursor blinking effect
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 400)

    return () => clearInterval(cursorInterval)
  }, [])

  useEffect(() => {
    // Lightning strike effect - random intensity changes (no prophecy change)
    const lightningInterval = setInterval(() => {
      if (Math.random() < 0.1) { // 10% chance every interval
        setLightningIntensity(1.5)
        setTimeout(() => setLightningIntensity(0.3), 200)
      }
    }, 2000)

    return () => clearInterval(lightningInterval)
  }, [])

  useEffect(() => {
    if (currentLine < currentProphecySentences.length) {
      const sentence = currentProphecySentences[currentLine]
      let charIndex = 0

      const typeInterval = setInterval(() => {
        if (charIndex < sentence.length) {
          setCurrentText(prev => prev + sentence[charIndex])
          charIndex++
        } else {
          clearInterval(typeInterval)
          // Pause after each sentence
          setTimeout(() => {
            setCurrentLine(prev => prev + 1)
            setCurrentText('')
          }, currentLine === currentProphecySentences.length - 1 ? 3000 : 1500)
        }
      }, 50) // Typing speed for handwritten effect

      return () => clearInterval(typeInterval)
    } else {
      // All sentences finished, fade out
      setTimeout(() => {
        setFadeOut(true)
        setTimeout(() => {
          onComplete()
        }, 2500)
      }, 4000)
    }
  }, [currentLine, currentProphecySentences, onComplete])

  return (
    <div
      className={`fixed inset-0 z-[100] bg-black flex items-center justify-center transition-opacity duration-2000 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Lightning background */}
      <div className="absolute inset-0">
        <Lightning
          hue={220}
          xOffset={0}
          speed={0.8}
          intensity={lightningIntensity}
          size={0.8}
        />
      </div>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Floating mystical particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 bg-blue-400/40 rounded-full animate-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${2.5 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl text-blue-300 mb-4 tracking-wider drop-shadow-lg">
            ✧ HackArts ✧
          </h1>
          <div className="w-48 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto animate-shimmer" />
        </div>

        {/* Typing area */}
        <div className="min-h-[400px] flex flex-col items-center justify-center">
          {/* Previous sentences */}
          {currentProphecySentences.slice(0, currentLine).map((sentence, index) => (
            <p
              key={`sentence-${index}`}
              className="font-handwritten text-blue-200 text-xl leading-relaxed mb-4 text-center animate-fadeInUp drop-shadow-md"
              style={{
                animationDelay: `${index * 200}ms`,
                textShadow: '0 0 15px rgba(147, 197, 253, 0.4)',
                fontStyle: 'italic',
                letterSpacing: '0.05em'
              }}
            >
              {sentence}
            </p>
          ))}

          {/* Current typing sentence */}
          {currentLine < currentProphecySentences.length && (
            <div className="relative mb-6">
              <p
                className="font-handwritten text-blue-100 text-2xl leading-relaxed text-center drop-shadow-lg"
                style={{
                  textShadow: '0 0 20px rgba(147, 197, 253, 0.5)',
                  fontStyle: 'italic',
                  letterSpacing: '0.08em',
                  animation: 'handwriting 0.15s infinite alternate'
                }}
              >
                {currentText}
                <span
                  className={`inline-block w-1 h-8 bg-blue-300 ml-2 transition-opacity duration-300 ${
                    showCursor ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    textShadow: '0 0 10px rgba(147, 197, 253, 0.8)'
                  }}
                />
              </p>

              {/* Handwritten wobble effect overlay */}
              <div
                className="absolute inset-0 pointer-events-none opacity-30"
                style={{
                  background: 'linear-gradient(45deg, transparent 30%, rgba(147, 197, 253, 0.1) 50%, transparent 70%)',
                  animation: 'handwriting 0.1s infinite alternate'
                }}
              />
            </div>
          )}
        </div>

        {/* Bottom mystical elements */}
        <div className="text-center mt-8">
          <p className="text-blue-400/70 text-sm tracking-widest uppercase font-display animate-pulse drop-shadow-sm">
            The prophecy unfolds...
          </p>
          <div className="flex justify-center mt-4 space-x-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 bg-blue-400/50 rounded-full animate-pulse"
                style={{
                  animationDelay: `${i * 0.4}s`,
                  boxShadow: '0 0 8px rgba(147, 197, 253, 0.3)'
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
