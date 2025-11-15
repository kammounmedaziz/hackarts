import React from 'react'
import { sponsors } from '../data/sponsorsData'

function Tier({ title, items }) {
  return (
    <div className="mb-12">
      <h3 className="font-display text-2xl text-gold mb-6 text-center">{title}</h3>
      <div className="flex flex-wrap justify-center gap-6">
        {items.map((s) => (
          <div 
            key={s.name} 
            className="glass-effect magical-border p-6 rounded-lg flex items-center gap-4 hover:shadow-xl hover:shadow-gold/10 transition-all duration-300 hover:-translate-y-1" 
            aria-label={`${s.name} sponsor`}
          >
            <img src={s.logo} alt={`${s.name} logo placeholder`} className="w-12 h-12 opacity-80" />
            <div className="text-gray-200 font-medium">{s.name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Sponsors() {
  return (
    <section id="sponsors" className="py-16" aria-label="Sponsors">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-display text-4xl text-gold mb-4">Sponsors</h2>
        <p className="text-gray-200/90 text-lg max-w-3xl mb-12">Thanks to our generous sponsors (placeholder data).</p>
        <Tier title="Platinum" items={sponsors.platinum} />
        <Tier title="Gold" items={sponsors.gold} />
        <Tier title="Silver" items={sponsors.silver} />
      </div>
    </section>
  )
}
