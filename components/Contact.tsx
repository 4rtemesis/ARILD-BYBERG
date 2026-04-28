import Reveal from '@/components/Reveal'

export default function Contact() {
  return (
    <section id="kontakt" className="bg-navy-600 border-t border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-14 sm:py-16 flex flex-col sm:flex-row sm:justify-center gap-8 sm:gap-20">
          <Reveal delay={0}>
            <a href="tel:51421173" className="flex items-center gap-4 group">
              <svg className="w-4 h-4 sm:w-8 sm:h-8 text-white/40 group-hover:text-white/70 transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-label="Telefon">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-white text-sm sm:text-xl font-bold group-hover:text-white/80 transition-colors">51 42 11 73</span>
            </a>
          </Reveal>

          <Reveal delay={100}>
            <a href="mailto:arild@kleppnett.no" className="flex items-center gap-4 group">
              <svg className="w-4 h-4 sm:w-8 sm:h-8 text-white/40 group-hover:text-white/70 transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-label="E-post">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-white text-sm sm:text-xl font-bold group-hover:text-white/80 transition-colors">arild@kleppnett.no</span>
            </a>
          </Reveal>

          <Reveal delay={200}>
            <a
              href="https://maps.google.com/?q=Kleppvegen+788,+4354+Voll,+Norge"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group"
            >
              <svg className="w-4 h-4 sm:w-8 sm:h-8 text-white/40 group-hover:text-white/70 transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-label="Adresse">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-white text-sm sm:text-xl font-bold group-hover:text-white/80 transition-colors">Kleppvegen 788, 4354 Voll</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
