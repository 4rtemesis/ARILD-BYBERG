'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import MesterMerket from '@/assets/Mester_merket.png'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      if (window.scrollY > 40) setMenuOpen(false)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-white/10 transition-all duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-16' : 'h-28'}`}>
          <a href="#" className="flex items-center gap-3">
            <Image
              src={MesterMerket}
              alt="Mesterbrev"
              width={48}
              height={48}
              className={`invert opacity-70 object-contain transition-all duration-300 ${scrolled ? 'w-7 h-7' : 'w-11 h-11'}`}
            />
            <div className="leading-tight">
              <span className={`block font-bold text-white tracking-tight transition-all duration-300 ${scrolled ? 'text-sm' : 'text-xl'}`}>
                Arild Byberg AS
              </span>
              <span className={`block text-navy-300 transition-all duration-300 ${scrolled ? 'text-xs' : 'text-sm'}`}>
                Rørlegger · VVS siden 1998
              </span>
            </div>
          </a>

          <nav className="hidden sm:flex items-center gap-7">
            <a href="#tjenester" className="text-white/55 hover:text-white text-sm transition-colors">Tjenester</a>
            <a href="#kontakt" className="text-white/55 hover:text-white text-sm transition-colors">Kontakt</a>
            <a href="#praktisk" className="text-white/55 hover:text-white text-sm transition-colors">Praktisk</a>
          </nav>

          <a
            href="tel:51421173"
            className={`hidden sm:flex items-center gap-2 bg-white hover:bg-gray-100 text-navy-900 rounded-lg font-bold transition-all duration-300 ${scrolled ? 'px-4 py-2 text-sm' : 'px-5 py-3 text-base'}`}
          >
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            51 42 11 73
          </a>

          <button
            className="sm:hidden text-white/70 hover:text-white p-2 -mr-2 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Lukk meny' : 'Åpne meny'}
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="sm:hidden border-t border-white/10 bg-gray-950/95 backdrop-blur-md">
          <nav className="max-w-5xl mx-auto px-4 py-2 flex flex-col">
            <a href="#tjenester" onClick={close} className="text-white/70 hover:text-white text-base py-3 border-b border-white/10 transition-colors">
              Tjenester
            </a>
            <a href="#kontakt" onClick={close} className="text-white/70 hover:text-white text-base py-3 border-b border-white/10 transition-colors">
              Kontakt
            </a>
            <a href="#praktisk" onClick={close} className="text-white/70 hover:text-white text-base py-3 border-b border-white/10 transition-colors">
              Praktisk
            </a>
            <a href="tel:51421173" onClick={close} className="flex items-center gap-2 text-white font-semibold py-3 transition-colors">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              51 42 11 73
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
