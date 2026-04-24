export default function About() {
  return (
    <section id="om-oss" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <p className="text-warm-600 text-sm font-semibold uppercase tracking-widest mb-3">
            Om oss
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
            Arild Byberg – rørlegger på Voll
          </h2>

          <div className="space-y-5 text-gray-600 leading-relaxed">
            <p>
              Arild Byberg AS ble etablert i 1998 og har siden da levert VVS-tjenester
              til private husholdninger, hytteeiere og næringsbygg i Voll og resten av
              Rogaland. Som enemannsforetak betyr det at du alltid har direkte kontakt
              med Arild – både ved henvendelse, under oppdraget og etterpå.
            </p>
            <p>
              Bedriften holder til på Kleppvegen 788 på Voll, og vi er godt kjent i
              lokalområdet. Det gir korte kjøretider og mulighet for rask respons når
              noe haster.
            </p>
            <p>
              Vår tilnærming er enkel: gjøre jobben grundig, kommunisere åpent, og
              sørge for at du er fornøyd med resultatet. Hvert oppdrag – stort som
              lite – utføres med respekt for hjemmet ditt og med fokus på kvalitet.
            </p>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="tel:51421173"
              className="inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Ring 51 42 11 73
            </a>
            <a
              href="mailto:arild@kleppnett.no"
              className="inline-flex items-center justify-center gap-2 border border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-semibold px-6 py-3.5 rounded-xl transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Send e-post
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
