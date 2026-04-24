'use client'

import { useState } from 'react'

const PHONE = '51421173'
const PHONE_DISPLAY = '51 42 11 73'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex flex-col leading-tight">
            <span className="text-base font-bold text-navy-900 tracking-tight">Arild Byberg AS</span>
            <span className="text-xs text-gray-500">Rørlegger · VVS siden 1998</span>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            <a href="#tjenester" className="text-sm text-gray-600 hover:text-navy-800 transition-colors font-medium">
              Tjenester
            </a>
            <a href="#om-oss" className="text-sm text-gray-600 hover:text-navy-800 transition-colors font-medium">
              Om oss
            </a>
            <a href="#kontakt" className="text-sm text-gray-600 hover:text-navy-800 transition-colors font-medium">
              Kontakt
            </a>
            <a
              href={`tel:${PHONE}`}
              className="flex items-center gap-2 bg-navy-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-navy-800 transition-colors"
            >
              <PhoneIcon />
              {PHONE_DISPLAY}
            </a>
          </nav>

          <div className="flex md:hidden items-center gap-2">
            <a
              href={`tel:${PHONE}`}
              aria-label={`Ring ${PHONE_DISPLAY}`}
              className="bg-navy-900 text-white px-3 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5"
            >
              <PhoneIcon />
              <span className="sr-only sm:not-sr-only">{PHONE_DISPLAY}</span>
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label={open ? 'Lukk meny' : 'Åpne meny'}
              aria-expanded={open}
            >
              {open ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="md:hidden border-t border-gray-100 py-4 flex flex-col gap-1 pb-5">
            {[
              { href: '#tjenester', label: 'Tjenester' },
              { href: '#om-oss', label: 'Om oss' },
              { href: '#kontakt', label: 'Kontakt' },
            ].map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="text-gray-700 text-sm font-medium py-2 px-1 rounded hover:bg-gray-50 transition-colors"
              >
                {label}
              </a>
            ))}
            <div className="border-t border-gray-100 mt-2 pt-3 flex flex-col gap-2">
              <a href={`tel:${PHONE}`} className="text-navy-800 text-sm font-semibold">
                Ring: {PHONE_DISPLAY}
              </a>
              <a href="mailto:arild@kleppnett.no" className="text-navy-800 text-sm font-semibold">
                arild@kleppnett.no
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

function PhoneIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
}
