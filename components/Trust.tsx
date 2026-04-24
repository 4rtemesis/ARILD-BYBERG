const items = [
  {
    icon: 'calendar',
    title: 'Etablert 1998',
    body: 'Over 25 år med VVS-arbeid i Rogaland. Lang og bred erfaring fra alle typer oppdrag – store og små.',
  },
  {
    icon: 'location',
    title: 'Lokal på Voll',
    body: 'Vi holder til på Kleppvegen 788 på Voll og kjenner området godt. Kort vei gir rask og effektiv respons.',
  },
  {
    icon: 'person',
    title: 'Personlig oppfølging',
    body: 'Du snakker alltid med Arild direkte. Ingen mellomledd, ingen misforståelser – fra første samtale til ferdig jobb.',
  },
  {
    icon: 'badge',
    title: 'Høy faglig standard',
    body: 'Kvalitetsbevisst utførelse på hvert oppdrag. Vi tar oss tid til å gjøre jobben ordentlig.',
  },
]

export default function Trust() {
  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
            Hvorfor velge Arild Byberg AS?
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Vi er en liten, lokal bedrift – det er styrken vår.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item) => (
            <article
              key={item.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-3"
            >
              <div className="w-11 h-11 rounded-xl bg-navy-50 flex items-center justify-center text-navy-700">
                <TrustIcon type={item.icon} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg leading-snug">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function TrustIcon({ type }: { type: string }) {
  if (type === 'calendar') {
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    )
  }
  if (type === 'location') {
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  }
  if (type === 'person') {
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    )
  }
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    </svg>
  )
}
