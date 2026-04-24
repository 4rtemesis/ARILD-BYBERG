const checklistItems = [
  'Ny rørføring og tilkoblinger',
  'Installasjon av dusj, badekar og toalett',
  'Gulvvarme – rørleggerarbeid',
  'Membran og vanntetting',
  'Tilpasning til eksisterende systemer',
  'Ryddig utførelse i samarbeid med andre håndverkere',
]

const stats = [
  { value: '25+', label: 'Års VVS-erfaring' },
  { value: '1998', label: 'Etablert' },
  { value: 'Voll', label: 'Lokalt forankret' },
  { value: 'Direkte', label: 'Kontakt med Arild' },
]

export default function BathroomFeature() {
  return (
    <section className="py-16 md:py-24 bg-navy-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-warm-400 text-sm font-semibold uppercase tracking-widest mb-4">
              Spesialkompetanse
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight">
              Baderom og våtrom –{' '}
              <span className="text-warm-400">gjort riktig første gang</span>
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Renovering av baderom og våtrom stiller høye krav til rørleggerarbeidet.
              Feil utførelse kan gi kostbare vannskader. Arild Byberg AS leverer
              rørleggerarbeidet solid og fagmessig – slik at badet ditt holder seg
              tett og funksjonelt i mange år fremover.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Vi samarbeider gjerne med flisleggere og snekker, og sørger for at
              rørleggerarbeidet er planlagt og utført i riktig rekkefølge.
            </p>

            <ul className="space-y-3 mb-8" aria-label="Hva vi leverer">
              {checklistItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-300">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-warm-500/20 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-3 h-3 text-warm-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="tel:51421173"
              className="inline-flex items-center gap-2 bg-warm-500 hover:bg-warm-400 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Ring for en prat – 51 42 11 73
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/8 rounded-2xl p-6 text-center border border-white/10"
              >
                <div className="text-3xl font-bold text-warm-400 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
