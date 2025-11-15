import React, { useState } from 'react'

export default function Registration() {
  const [form, setForm] = useState({ name: '', email: '', role: '', team: '', house: '' })

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function onSubmit(e) {
    e.preventDefault()
    // Placeholder: hook this to your backend or event manager
    alert(`Thanks ${form.name || 'creator'}! Registration submitted (placeholder).`)
  }

  return (
    <section id="registration" className="py-16 bg-gradient-to-b from-white/5 to-transparent" aria-label="Registration">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="font-display text-4xl text-gold mb-4">Registration</h2>
        <p className="text-gray-200/90 text-lg mb-8">Sign up to join the magic. Fields are styled with magical focus effects.</p>
        <form className="glass-effect magical-border p-8 rounded-lg space-y-6" onSubmit={onSubmit}>
          <label className="block">
            <span className="text-gray-200 font-medium mb-2 block">Name</span>
            <input 
              name="name" 
              value={form.name} 
              onChange={onChange} 
              placeholder="Your name" 
              required 
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all"
            />
          </label>
          <label className="block">
            <span className="text-gray-200 font-medium mb-2 block">Email</span>
            <input 
              type="email" 
              name="email" 
              value={form.email} 
              onChange={onChange} 
              placeholder="you@magic.com" 
              required 
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all"
            />
          </label>
          <label className="block">
            <span className="text-gray-200 font-medium mb-2 block">Role</span>
            <input 
              name="role" 
              value={form.role} 
              onChange={onChange} 
              placeholder="Designer / Developer / Creator" 
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all"
            />
          </label>
          <label className="block">
            <span className="text-gray-200 font-medium mb-2 block">Team Size</span>
            <input 
              name="team" 
              value={form.team} 
              onChange={onChange} 
              placeholder="1-6" 
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all"
            />
          </label>
          <label className="block">
            <span className="text-gray-200 font-medium mb-2 block">Hogwarts House Preference</span>
            <select 
              name="house" 
              value={form.house} 
              onChange={onChange}
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-gray-100 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all"
            >
              <option value="">Choose a house</option>
              <option value="gryffindor">Gryffindor</option>
              <option value="slytherin">Slytherin</option>
              <option value="ravenclaw">Ravenclaw</option>
              <option value="hufflepuff">Hufflepuff</option>
            </select>
          </label>
          <div className="pt-4">
            <button 
              className="w-full px-6 py-3 bg-gradient-to-r from-gold to-[#f5e6c9] text-gray-900 font-bold rounded-lg hover:shadow-xl hover:shadow-gold/20 transition-all duration-300 transform hover:-translate-y-1" 
              type="submit"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
