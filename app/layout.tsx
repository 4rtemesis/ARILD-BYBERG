import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://arildbyberg.no'),
  title: {
    default: 'Arild Byberg AS – Rørlegger i Voll, Rogaland',
    template: '%s | Arild Byberg AS',
  },
  description:
    'Erfaren rørlegger på Voll i Rogaland siden 1998. Arild Byberg AS tilbyr alle VVS-tjenester: baderom, rørarbeid, varmtvannstank, lekkasjereparasjon og mer. Ring 51 42 11 73.',
  keywords: [
    'rørlegger Voll',
    'rørlegger Rogaland',
    'rørlegger Klepp',
    'VVS Voll',
    'VVS Rogaland',
    'baderom renovering Rogaland',
    'varmtvannstank Rogaland',
    'rørlegger Jæren',
    'Arild Byberg',
    'rørlegger nærsteby Stavanger',
    'lekkasjereparasjon Rogaland',
    'tett avløp Voll',
  ],
  openGraph: {
    type: 'website',
    locale: 'nb_NO',
    url: 'https://arildbyberg.no',
    siteName: 'Arild Byberg AS',
    title: 'Arild Byberg AS – Rørlegger i Voll, Rogaland',
    description:
      'Erfaren rørlegger på Voll i Rogaland siden 1998. Alle VVS-tjenester med personlig oppfølging. Ring 51 42 11 73.',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://arildbyberg.no',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'Plumber'],
  name: 'Arild Byberg AS',
  description:
    'Erfaren rørlegger på Voll i Rogaland siden 1998. VVS-tjenester for hjem, hytter og næringsbygg.',
  url: 'https://arildbyberg.no',
  telephone: '+4751421173',
  email: 'arild@kleppnett.no',
  foundingDate: '1998',
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Kleppvegen 788',
    addressLocality: 'Voll',
    postalCode: '4354',
    addressRegion: 'Rogaland',
    addressCountry: 'NO',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 58.7503,
    longitude: 5.6322,
  },
  areaServed: [
    { '@type': 'City', name: 'Voll' },
    { '@type': 'AdministrativeArea', name: 'Klepp' },
    { '@type': 'AdministrativeArea', name: 'Rogaland' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'VVS-tjenester',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Baderom og våtrom renovering' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Rørarbeid nybygg og renovering' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sanitæranlegg installasjon og vedlikehold' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Kjøkken- og vaskerominnstallasjoner' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Varmtvannstank installasjon og service' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Vannbåren varme' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Lekkasjereparasjon' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Åpning av tette avløp' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Rørutskifting' } },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nb">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
