import Image from 'next/image'
import MesterMerket from '@/assets/Mester_merket.png'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      >
        <source src="/video.mp4" type="video/mp4" />
      </video>

      {/* Fades from transparent at top to navy-900 at bottom – matching header and sections below */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/65 to-navy-900/10" />

      <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-32">
        <p className="text-white/40 text-xs font-semibold uppercase tracking-[0.25em] mb-6">
          Est. 1998 · Voll, Rogaland
        </p>

        <h1 className="font-black text-white leading-none tracking-tight mb-8 text-5xl sm:text-7xl lg:text-8xl">
          Rørlegger
          <br />
          <span className="text-navy-300">du stoler på.</span>
        </h1>

        <div className="h-px bg-white/15 mb-8" />

        <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
          <p className="text-white/55 text-sm leading-relaxed max-w-[280px]">
            Rask utbedring av lekkasjer, tette avløp og alt innen VVS.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="tel:51421173"
              className="inline-flex items-center gap-2.5 bg-white hover:bg-gray-100 text-navy-900 font-bold px-6 py-3 rounded-lg transition-colors text-sm"
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Ring 51 42 11 73
            </a>
            <a
              href="mailto:arild@kleppnett.no"
              className="inline-flex items-center gap-2.5 border border-white/25 text-white hover:bg-white/10 font-medium px-6 py-3 rounded-lg transition-colors text-sm"
            >
              Send e-post
            </a>
          </div>

          <div className="self-center sm:ml-auto">
            <Image
              src={MesterMerket}
              alt="Mesterbrev i rørleggerfaget"
              width={34}
              height={34}
              className="invert opacity-50"
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-white/30">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
