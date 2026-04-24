type ContactCardProps = {
  icon: 'phone' | 'mail' | 'location'
  label: string
  value: string
  href: string
  linkText: string
  external?: boolean
}

function ContactCard({ icon, label, value, href, linkText, external }: ContactCardProps) {
  return (
    <article className="bg-white/10 rounded-2xl p-6 text-center flex flex-col items-center gap-3 border border-white/10">
      <div className="w-12 h-12 rounded-xl bg-warm-500/20 flex items-center justify-center">
        <ContactIcon type={icon} />
      </div>
      <p className="text-gray-400 text-xs uppercase tracking-wider font-medium">{label}</p>
      <p className="text-white font-medium text-sm leading-snug">{value}</p>
      <a
        href={href}
        className="text-warm-400 hover:text-warm-300 text-sm font-semibold transition-colors"
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {linkText} →
      </a>
    </article>
  )
}

export default function Contact() {
  return (
    <section id="kontakt" className="py-16 md:py-24 bg-navy-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-warm-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Kontakt
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Ta kontakt – vi hjelper gjerne
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Ikke nøl med å ringe eller sende e-post. Arild svarer personlig og
            hjelper deg finne en god løsning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-3xl mx-auto">
          <ContactCard
            icon="phone"
            label="Telefon"
            value="51 42 11 73"
            href="tel:51421173"
            linkText="Ring nå"
          />
          <ContactCard
            icon="mail"
            label="E-post"
            value="arild@kleppnett.no"
            href="mailto:arild@kleppnett.no"
            linkText="Send e-post"
          />
          <ContactCard
            icon="location"
            label="Adresse"
            value={'Kleppvegen 788\n4354 Voll, Rogaland'}
            href="https://maps.google.com/?q=Kleppvegen+788,+4354+Voll,+Norge"
            linkText="Se i kart"
            external
          />
        </div>
      </div>
    </section>
  )
}

function ContactIcon({ type }: { type: 'phone' | 'mail' | 'location' }) {
  if (type === 'phone') {
    return (
      <svg className="w-5 h-5 text-warm-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    )
  }
  if (type === 'mail') {
    return (
      <svg className="w-5 h-5 text-warm-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )
  }
  return (
    <svg className="w-5 h-5 text-warm-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
}
