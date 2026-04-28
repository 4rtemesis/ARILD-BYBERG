import Image from 'next/image'
import type { StaticImageData } from 'next/image'
import Reveal from '@/components/Reveal'
import houseIcon from '@/assets/house_16398825.png'
import bathtubIcon from '@/assets/bathtub_6223115.png'
import flameIcon from '@/assets/flame_3520678.png'
import shoppingIcon from '@/assets/shopping-list_9332352.png'

const services: {
  audience: string
  title: string
  description: string
  src: StaticImageData
  filter: string
  labelColor: string
}[] = [
  {
    audience: 'For boligeiere og hytteeiere',
    title: 'Sanitær, vann og avløp',
    description:
      'Effektive og trygge løsninger for vann og avløp i bolig og hytte. Installasjon, vedlikehold og utskifting av sanitæranlegg, kraner, toaletter, servanter, oppvaskmaskiner og annet VVS-utstyr.',
    src: houseIcon,
    filter: 'brightness(0) saturate(100%) invert(76%) sepia(26%) saturate(759%) hue-rotate(112deg) brightness(100%)',
    labelColor: 'text-emerald-400',
  },
  {
    audience: 'For deg som skal pusse opp badet',
    title: 'Bad og våtrom',
    description:
      'Rehabilitering og totalrenovering av bad og våtrom med fokus på funksjon, stil og forskriftsmessig utførelse. Personlig oppfølging og solid håndverk fra planlegging til ferdig resultat.',
    src: bathtubIcon,
    filter: 'brightness(0) saturate(100%) invert(62%) sepia(69%) saturate(668%) hue-rotate(196deg) brightness(102%)',
    labelColor: 'text-blue-400',
  },
  {
    audience: 'For kunder som trenger varme- og energiløsninger',
    title: 'Varmeanlegg og vannbåren varme',
    description:
      'Montering, service og vedlikehold av varmeanlegg, inkludert vannbåren varme. For kunder som ønsker stabil oppvarming, bedre komfort og mer energieffektive løsninger.',
    src: flameIcon,
    filter: 'brightness(0) saturate(100%) invert(66%) sepia(60%) saturate(1195%) hue-rotate(340deg) brightness(101%)',
    labelColor: 'text-orange-400',
  },
  {
    audience: 'For nybygg, tilbygg og større renoveringer',
    title: 'Komplett VVS til byggeprosjekter',
    description:
      'Rørleggertjenester for nybygg, tilbygg og renoveringsprosjekter. Komplett VVS-leveranse til boligprosjekter, hytter og næringsbygg etter gjeldende forskrifter.',
    src: shoppingIcon,
    filter: 'brightness(0) saturate(100%) invert(82%) sepia(48%) saturate(1005%) hue-rotate(338deg) brightness(101%)',
    labelColor: 'text-amber-400',
  },
]

export default function Services() {
  return (
    <section id="tjenester" className="py-16 md:py-24 bg-navy-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12">
            <p className="text-white/30 text-xs font-semibold uppercase tracking-widest mb-3">
              Tjenester
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Alt innen VVS – for hjem, hytte og næring
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 100}>
              <article className="flex flex-col gap-3 py-8 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 flex-shrink-0">
                    <Image
                      src={service.src}
                      alt=""
                      width={40}
                      height={40}
                      className="w-full h-full object-contain"
                      style={{ filter: service.filter }}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white leading-snug">{service.title}</h3>
                    <p className={`${service.labelColor} text-xs font-semibold uppercase tracking-wider mt-0.5`}>
                      {service.audience}
                    </p>
                  </div>
                </div>
                <p className="text-white/50 text-sm leading-relaxed">
                  {service.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
            <p className="text-white/40 text-sm">Ikke sikker på om vi kan hjelpe deg?</p>
            <a
              href="tel:51421173"
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-navy-900 font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Ring og spør – 51 42 11 73
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
