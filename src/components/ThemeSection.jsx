import React from 'react'

const houses = [
  { id: 'gryffindor', name: 'Gryffindor', color: '#7B0F0F', bgColor: 'bg-gryffindor', traits: 'Bravery, Courage', crest: '/public/assets/book.svg' },
  { id: 'slytherin', name: 'Slytherin', color: '#0F5A2B', bgColor: 'bg-slytherin', traits: 'Ambition, Cunning', crest: '/public/assets/potion.svg' },
  { id: 'ravenclaw', name: 'Ravenclaw', color: '#0F2F5A', bgColor: 'bg-ravenclaw', traits: 'Wisdom, Wit', crest: '/public/assets/wand.svg' },
  { id: 'hufflepuff', name: 'Hufflepuff', color: '#A87F0F', bgColor: 'bg-hufflepuff', traits: 'Loyalty, Hard work', crest: '/public/assets/book.svg' },
]

export default function ThemeSection() {
  return (
    <section id="theme" className="py-16" aria-label="Theme: Hogwarts Houses">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-display text-4xl text-gold mb-4">Theme & Houses</h2>
        <p className="text-gray-200/90 text-lg max-w-3xl mb-8">Explore the house-inspired themes you can draw from during HackArts.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {houses.map((h) => (
            <article 
              className="glass-effect p-6 rounded-lg border-2 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/60" 
              key={h.id} 
              style={{ borderColor: h.color }}
            >
              <div className="flex justify-center mb-4" aria-hidden>
                <img src={h.crest} alt={`${h.name} crest placeholder`} className="w-16 h-16 opacity-80" />
              </div>
              <h3 className="text-2xl font-bold text-center mb-2" style={{ color: h.color }}>{h.name}</h3>
              <p className="text-gray-300 text-center text-sm mb-3">{h.traits}</p>
              <p className="text-gray-400 text-sm text-center">Use {h.name} colors, textures, and motifs subtly in your designs.</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
