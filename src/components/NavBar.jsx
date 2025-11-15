import React, { useState } from 'react'

export default function NavBar() {
  const [open, setOpen] = useState(false)

  const links = [
    'Home',
    'About',
    'Theme',
    'Schedule',
    'Venue',
    'Registration',
    'Sponsors',
    'Contact',
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md" role="banner">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between" aria-label="Main navigation">
        <div className="font-display text-gold text-2xl tracking-wide">HackArts</div>
        <button
          className={`md:hidden flex flex-col gap-1 p-2 ${open ? 'open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className={`block w-6 h-0.5 bg-gray-100 transition-transform ${open ? 'rotate-45 translate-y-1.5' : ''}`} />
          <span className={`block w-6 h-0.5 bg-gray-100 transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-gray-100 transition-transform ${open ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
        <ul className={`${open ? 'flex' : 'hidden'} md:flex flex-col md:flex-row gap-4 absolute md:static top-16 right-4 md:top-auto md:right-auto bg-bg-darker md:bg-transparent p-4 md:p-0 rounded-lg md:rounded-none`}>
          {links.map((label) => (
            <li key={label}>
              <a 
                href={`#${label.toLowerCase()}`} 
                className="text-gray-100 hover:text-gold transition-colors duration-300 flex items-center gap-1 hover:text-glow"
              >
                <span className="opacity-70" aria-hidden="true">✨</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

