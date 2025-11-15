import React from 'react'

export default function About() {
  return (
    <section id="about" className="py-16 bg-gradient-to-b from-white/5 to-transparent" aria-label="About HackArts">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-display text-4xl text-gold mb-4">About HackArts</h2>
        <p className="text-gray-200/90 text-lg max-w-3xl mb-8">
          HackArts is a design hackathon where creativity meets magic. We bring designers,
          developers, and creators together to build enchanting experiences inspired by
          castle aesthetics, house traits, and cinematic magic.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-effect magical-border p-6 rounded-lg">
            <h3 className="text-gold text-xl font-bold mb-2">Purpose</h3>
            <p className="text-gray-300">
              Encourage creative experimentation at the intersection of design and
              storytelling. Build installations, interfaces, and immersive pieces.
            </p>
          </div>
          <div className="glass-effect magical-border p-6 rounded-lg">
            <h3 className="text-gold text-xl font-bold mb-2">Who should join</h3>
            <p className="text-gray-300">Designers, developers, storytellers, artists, and anyone with imagination.</p>
          </div>
          <div className="glass-effect magical-border p-6 rounded-lg">
            <h3 className="text-gold text-xl font-bold mb-2">What to expect</h3>
            <p className="text-gray-300">Workshops, mentorship, themed challenges, and a showcase in a cinematic setting.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
