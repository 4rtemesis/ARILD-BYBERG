export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-950 text-gray-400 pt-12 pb-28 md:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div>
            <p className="text-white font-bold text-base mb-1">Arild Byberg AS</p>
            <p className="text-sm text-gray-500 mb-4">Rørlegger og VVS-tjenester<br />Etablert 1998</p>
            <p className="text-sm leading-relaxed">
              Profesjonelt rørleggerarbeid i Voll og Rogaland. Personlig oppfølging fra første kontakt til ferdig jobb.
            </p>
          </div>

          <div>
            <p className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Kontakt</p>
            <address className="not-italic space-y-2 text-sm">
              <p>
                <a href="tel:51421173" className="hover:text-white transition-colors">
                  Tlf: 51 42 11 73
                </a>
              </p>
              <p>
                <a href="mailto:arild@kleppnett.no" className="hover:text-white transition-colors">
                  arild@kleppnett.no
                </a>
              </p>
              <p>Kleppvegen 788</p>
              <p>4354 Voll, Rogaland</p>
            </address>
          </div>

          <div>
            <p className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Tjenester</p>
            <ul className="space-y-1.5 text-sm">
              {[
                'Baderom og våtrom',
                'Nybygg og renovering',
                'Varmtvannstank',
                'Lekkasjereparasjon',
                'Tette avløp',
                'Rørutskifting',
                'Vannbåren varme',
              ].map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-sm">
          <p>© {year} Arild Byberg AS. Alle rettigheter forbeholdt.</p>
          <p className="text-gray-600 text-xs">
            Rørlegger Voll · Rørlegger Rogaland · Rørlegger Klepp · VVS Jæren
          </p>
        </div>
      </div>
    </footer>
  )
}
