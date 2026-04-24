export default function Hero() {
  return (
    <section className="relative bg-navy-900 text-white pt-32 pb-20 md:pt-44 md:pb-32">
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, #0a173d 0%, #122358 50%, #0a173d 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-warm-400 text-sm font-semibold uppercase tracking-widest mb-5">
            Rørlegger på Voll · Rogaland
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-6">
            Erfaren rørlegger
            <br />
            <span className="text-warm-400">i Rogaland</span>
            <br />
            siden 1998
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
            Arild Byberg AS utfører alle typer VVS-arbeid i Voll og omegn.
            Du snakker alltid direkte med Arild – personlig oppfølging
            og solid faglig utførelse fra start til slutt.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:51421173"
              className="inline-flex items-center justify-center gap-3 bg-warm-500 hover:bg-warm-400 text-white font-bold text-lg px-8 py-4 rounded-xl transition-colors shadow-lg shadow-warm-900/30"
            >
              <PhoneIcon />
              Ring 51 42 11 73
            </a>
            <a
              href="mailto:arild@kleppnett.no"
              className="inline-flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-lg px-8 py-4 rounded-xl transition-colors"
            >
              <MailIcon />
              Send e-post
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-gray-400">
            {[
              'Over 25 års erfaring',
              'Lokal på Voll, Rogaland',
              'Personlig oppfølging',
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckIcon />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function PhoneIcon() {
  return (
    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-warm-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  )
}
