import Reveal from '@/components/Reveal'

const items = [
  {
    icon: 'map',
    iconColor: 'text-rose-400',
    labelColor: 'text-rose-400',
    title: 'Serviceområde',
    label: 'Rogaland og Jæren',
    description:
      'Betjener kunder i Klepp, Sandnes, Stavanger, Sola, Time og resten av Jæren. Ta kontakt for å avtale befaring.',
  },
  {
    icon: 'clock',
    iconColor: 'text-green-400',
    labelColor: 'text-green-400',
    title: 'Åpningstider',
    label: 'Mandag – fredag',
    description:
      '07:00 – 16:00 på hverdager. Ring direkte for akutthjelp utenfor ordinær arbeidstid.',
  },
  {
    icon: 'building',
    iconColor: 'text-violet-400',
    labelColor: 'text-violet-400',
    title: 'Arild Byberg AS',
    label: 'Bedriftsinformasjon',
    description:
      'Org.nr: 979 078 638 · Mva-registrert · Godkjent mesterbrev i rørleggerfaget · Etablert 1998',
  },
]

export default function Info() {
  return (
    <section id="praktisk" className="py-16 md:py-24 bg-navy-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12">
            <p className="text-white/30 text-xs font-semibold uppercase tracking-widest mb-3">Praktisk</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Nyttig å vite</h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 120}>
              <article className="flex flex-col gap-3 py-8 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <InfoIcon type={item.icon} className={`w-10 h-10 flex-shrink-0 ${item.iconColor}`} />
                  <div>
                    <h3 className="text-xl font-bold text-white leading-snug">{item.title}</h3>
                    <p className={`${item.labelColor} text-xs font-semibold uppercase tracking-wider mt-0.5`}>
                      {item.label}
                    </p>
                  </div>
                </div>
                <p className="text-white/50 text-sm leading-relaxed">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function InfoIcon({ type, className }: { type: string; className: string }) {
  if (type === 'map') {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  }
  if (type === 'clock') {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  )
}
