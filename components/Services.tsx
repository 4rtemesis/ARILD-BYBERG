const services = [
  {
    title: 'Baderom og våtrom',
    description: 'Komplett rørleggerarbeid ved renovering av baderom og våtrom. Ny rørføring, tilkoblinger og sanitærutstyr.',
  },
  {
    title: 'Nybygg og renovering',
    description: 'VVS-installasjoner i nye bygg, tilbygg og ved større ombygginger. Vi legger opp rørføring fra bunnen av.',
  },
  {
    title: 'Sanitæranlegg',
    description: 'Installasjon og vedlikehold av sanitæranlegg for hjem, hytter og næringsbygg.',
  },
  {
    title: 'Kjøkken og vaskerom',
    description: 'Tilkobling av oppvaskmaskin, ny kran, armatur og alt av rørarbeid på kjøkken og vaskerom.',
  },
  {
    title: 'Varmtvannstank',
    description: 'Installasjon av ny tank, service på eksisterende anlegg, og utskifting når det er nødvendig.',
  },
  {
    title: 'Vannbåren varme',
    description: 'Effektive og energivennlige varmeløsninger med vannbåren varme for hjem og hytte.',
  },
  {
    title: 'Lekkasjereparasjon',
    description: 'Finn og reparer lekkasjer i rør, koblinger og sanitærutstyr. Ta kontakt raskt – lekkasjer kan gi store skader.',
  },
  {
    title: 'Tette avløp',
    description: 'Åpning og rens av blokkerte avløp i bad, kjøkken og vaskerom. Vi finner årsaken og løser problemet.',
  },
  {
    title: 'Rørutskifting',
    description: 'Utskifting av gamle, tette eller lekkende rør. Vi vurderer tilstanden og anbefaler riktig løsning.',
  },
  {
    title: 'Vedlikehold av varmeanlegg',
    description: 'Service og vedlikehold av varmeanlegg for å holde anlegget i god stand og unngå driftsstans.',
  },
  {
    title: 'Hytter',
    description: 'VVS-arbeid på hytta: innlegging av vann, sanitæranlegg og varmeanlegg tilpasset hytte-bruk.',
  },
  {
    title: 'Næringsbygg',
    description: 'VVS-tjenester for kontor, verksted og andre næringsbygg. Fast og pålitelig utførelse.',
  },
]

export default function Services() {
  return (
    <section id="tjenester" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-warm-600 text-sm font-semibold uppercase tracking-widest mb-3">
            Tjenester
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Alt innen VVS – for hjem, hytte og næring
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Arild Byberg AS hjelper deg med alle typer rørleggerarbeid i Voll og Rogaland,
            store som små oppdrag.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-gray-100 p-6 hover:border-navy-200 hover:shadow-md transition-all duration-200 group"
            >
              <div className="w-8 h-8 rounded-lg bg-navy-50 group-hover:bg-navy-100 flex items-center justify-center mb-4 transition-colors">
                <WrenchIcon />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-500 mb-5">Ikke sikker på om vi kan hjelpe deg?</p>
          <a
            href="tel:51421173"
            className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Ring og spør – 51 42 11 73
          </a>
        </div>
      </div>
    </section>
  )
}

function WrenchIcon() {
  return (
    <svg className="w-4 h-4 text-navy-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
}
