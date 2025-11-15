import React from 'react'

export default function Footer() {
  return (
    <footer className="py-8 bg-gradient-to-t from-black/20 to-transparent border-t border-white/5" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
        <div className="flex items-center gap-4">
          <img src="/public/assets/book.svg" alt="Hogwarts crest placeholder" className="w-12 h-12 opacity-70" />
        </div>
        <div className="text-gray-400 text-sm">
          <p className="mb-1">HackArts — October 31 - November 2, 2026 • Hogwarts Castle (placeholder)</p>
          <p>© {new Date().getFullYear()} HackArts. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
