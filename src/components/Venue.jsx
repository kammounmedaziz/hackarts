import React from 'react'

export default function Venue() {
  return (
    <section id="venue" className="py-16" aria-label="Venue details">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-display text-4xl text-gold mb-4">Venue</h2>
        <p className="text-gray-200/90 text-lg max-w-3xl mb-8">Hogwarts Castle (placeholder location) — immersive castle aesthetic.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="glass-effect magical-border p-6 rounded-lg">
            <h3 className="text-gold text-2xl font-bold mb-3">Location</h3>
            <p className="text-gray-300 mb-2">Great Hall Avenue, Enchanted Grounds, Scotland (fictional placeholder)</p>
            <p className="text-gray-400 text-sm">Public transport: Owl post recommended. :)</p>
          </div>
          <div className="rounded-lg overflow-hidden magical-border">
            {/* Replace src with your Google Maps embed link */}
            <iframe
              title="venue-map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345093743!2d144.9556513153165!3d-37.81732797975195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-64 border-0"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
