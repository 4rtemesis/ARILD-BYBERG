const issues = [
  {
    icon: 'drop',
    title: 'Lekkasje',
    description:
      'Lekkasjer kan gi store vannskader på kort tid. Er det vann der det ikke skal være – under servant, i vegg eller fra rør – ta kontakt raskt for en vurdering.',
  },
  {
    icon: 'drain',
    title: 'Tett avløp',
    description:
      'Blokkert avløp i bad, kjøkken eller vaskerom er et vanlig problem. Vi renser og åpner avløpet og finner årsaken slik at problemet ikke gjentar seg.',
  },
  {
    icon: 'heater',
    title: 'Varmtvannstank',
    description:
      'Ingen varmtvann, rar lyd fra tanken, eller synlig lekkasje? Vi undersøker og avgjør om det trengs service, reparasjon eller utskifting.',
  },
]

export default function Emergency() {
  return (
    <section className="py-16 md:py-24 bg-warm-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-warm-600 text-sm font-semibold uppercase tracking-widest mb-3">
            Vanlige problemer
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Oppstår det et problem? Ta kontakt.
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            De fleste VVS-problemer bør ikke vente. Ring Arild for en vurdering –
            vi hjelper deg raskt og ryddig.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {issues.map((issue) => (
            <article
              key={issue.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-warm-100/60"
            >
              <div className="w-12 h-12 rounded-2xl bg-warm-100 flex items-center justify-center mb-5">
                <IssueIcon type={issue.icon} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-3">{issue.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">{issue.description}</p>
              <a
                href="tel:51421173"
                className="inline-flex items-center gap-1 text-sm font-semibold text-navy-700 hover:text-navy-900 transition-colors"
              >
                Ring 51 42 11 73
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function IssueIcon({ type }: { type: string }) {
  if (type === 'drop') {
    return (
      <svg className="w-6 h-6 text-warm-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 2C9 6.5 5 10.5 5 14.5a7 7 0 0014 0C19 10.5 15 6.5 12 2z" />
      </svg>
    )
  }
  if (type === 'drain') {
    return (
      <svg className="w-6 h-6 text-warm-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    )
  }
  return (
    <svg className="w-6 h-6 text-warm-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  )
}
