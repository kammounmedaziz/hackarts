import React, { useState } from 'react'

export default function Contact() {
  const [msg, setMsg] = useState({ name: '', email: '', message: '' })

  function onChange(e) {
    setMsg({ ...msg, [e.target.name]: e.target.value })
  }

  function onSubmit(e) {
    e.preventDefault()
    alert('Message sent (placeholder)')
  }

  return (
    <section id="contact" className="py-16 bg-gradient-to-b from-white/5 to-transparent" aria-label="Contact">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="font-display text-4xl text-gold mb-4">Contact</h2>
        <p className="text-gray-200/90 text-lg mb-8">Questions? Reach out to the organizing team.</p>
        <form className="glass-effect magical-border p-8 rounded-lg space-y-6 mb-8" onSubmit={onSubmit}>
          <label className="block">
            <span className="text-gray-200 font-medium mb-2 block">Name</span>
            <input 
              name="name" 
              value={msg.name} 
              onChange={onChange} 
              required 
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all"
            />
          </label>
          <label className="block">
            <span className="text-gray-200 font-medium mb-2 block">Email</span>
            <input 
              name="email" 
              type="email" 
              value={msg.email} 
              onChange={onChange} 
              required 
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all"
            />
          </label>
          <label className="block">
            <span className="text-gray-200 font-medium mb-2 block">Message</span>
            <textarea 
              name="message" 
              value={msg.message} 
              onChange={onChange} 
              rows="5" 
              required 
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all resize-none"
            />
          </label>
          <div className="pt-4">
            <button 
              className="w-full px-6 py-3 bg-gradient-to-r from-gold to-[#f5e6c9] text-gray-900 font-bold rounded-lg hover:shadow-xl hover:shadow-gold/20 transition-all duration-300 transform hover:-translate-y-1" 
              type="submit"
            >
              Send
            </button>
          </div>
        </form>
        <div className="flex justify-center gap-6 text-gray-300">
          <a href="#" className="hover:text-gold transition-colors" aria-label="Twitter">Twitter</a>
          <a href="#" className="hover:text-gold transition-colors" aria-label="Instagram">Instagram</a>
          <a href="#" className="hover:text-gold transition-colors" aria-label="Discord">Discord</a>
        </div>
      </div>
    </section>
  )
}
