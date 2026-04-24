const steps = [
  {
    number: '01',
    title: 'Ta kontakt',
    description:
      'Ring eller send e-post til Arild. Forklar hva du trenger hjelp med, så avklarer vi raskt hva som skal til.',
  },
  {
    number: '02',
    title: 'Befaring og tilbud',
    description:
      'Vi ser på oppdraget og gir deg en vurdering av hva som må gjøres og hva det vil koste.',
  },
  {
    number: '03',
    title: 'Utførelse',
    description:
      'Arbeidet utføres ryddig og fagmessig. Vi holder deg orientert underveis, og avklarer hvis noe endrer seg.',
  },
  {
    number: '04',
    title: 'Ferdig resultat',
    description:
      'Vi gjennomgår arbeidet med deg. Du skal være trygg på at alt er som det skal, før vi pakker sammen.',
  },
]

export default function Process() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-warm-600 text-sm font-semibold uppercase tracking-widest mb-3">
            Slik fungerer det
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Fra første kontakt til ferdig jobb
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            En enkel og oversiktlig prosess – uten unødvendig byråkrati.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-navy-900 text-white font-bold text-base flex items-center justify-center mb-5 flex-shrink-0">
                {step.number}
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href="tel:51421173"
            className="inline-flex items-center gap-2 bg-warm-500 hover:bg-warm-400 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Start med å ringe – 51 42 11 73
          </a>
        </div>
      </div>
    </section>
  )
}
