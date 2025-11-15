import React from 'react'
import { schedule } from '../data/scheduleData'

export default function Schedule() {
  return (
    <section id="schedule" className="py-16 bg-gradient-to-b from-white/5 to-transparent" aria-label="Schedule">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-display text-4xl text-gold mb-4">Schedule</h2>
        <p className="text-gray-200/90 text-lg max-w-3xl mb-8">A timeline framed like enchanted scrolls and parchments.</p>
        <ul className="space-y-4">
          {schedule.map((item) => (
            <li key={item.time} className="flex gap-4 items-start">
              <div className="font-display text-gold text-lg min-w-[80px]">{item.time}</div>
              <div className="glass-effect magical-border p-4 rounded-lg flex-1">
                <h3 className="text-xl font-bold text-gray-100 mb-1">{item.title}</h3>
                <p className="text-gray-300">{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
