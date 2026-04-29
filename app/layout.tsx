import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CookieBanner from '@/components/CookieBanner'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://invicta-group.nl'),
  title: {
    default: 'Invicta Group BV | Transport & Logistiek',
    template: '%s | Invicta Group BV',
  },
  description:
    'Invicta Group BV is uw professionele partner voor transport en logistiek. Betrouwbaar, flexibel en altijd op tijd.',
  keywords: [
    'transport',
    'logistiek',
    'vrachtvervoer',
    'distributie',
    'transportbedrijf',
    'Nederland',
    'internationaal transport',
  ],
  authors: [{ name: 'Invicta Group BV' }],
  creator: 'Invicta Group BV',
  publisher: 'Invicta Group BV',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    url: 'https://invicta-group.nl',
    siteName: 'Invicta Group BV',
    title: 'Invicta Group BV | Transport & Logistiek',
    description:
      'Uw professionele partner voor transport en logistiek. Betrouwbaar, flexibel en altijd op tijd.',
    images: [
      {
        url: '/images/invicta-hero.jpg',
        width: 1200,
        height: 630,
        alt: 'Invicta Group BV - Transport & Logistiek',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Invicta Group BV | Transport & Logistiek',
    description:
      'Uw professionele partner voor transport en logistiek. Betrouwbaar, flexibel en altijd op tijd.',
    images: ['/images/invicta-hero.jpg'],
  },
  alternates: {
    canonical: 'https://invicta-group.nl',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Invicta Group BV',
              url: 'https://invicta-group.nl',
              logo: 'https://invicta-group.nl/images/logo.png',
              description:
                'Professionele partner voor transport en logistiek.',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Schietlood 14 D',
                addressLocality: '\'s-Gravenhage',
                postalCode: '2495AN',
                addressCountry: 'NL',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+31600000000',
                contactType: 'customer service',
                availableLanguage: ['Dutch', 'English'],
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              '@id': 'https://invicta-group.nl',
              name: 'Invicta Group BV',
              legalName: 'Invicta Group BV',
              image: 'https://invicta-group.nl/images/logo.png',
              telephone: '+31600000000',
              email: 'info@invicta-group.nl',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Schietlood 14 D',
                addressLocality: "'s-Gravenhage",
                postalCode: '2495AN',
                addressCountry: 'NL',
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  opens: '07:00',
                  closes: '18:00',
                },
              ],
              priceRange: '$$',
            }),
          }}
        />
      </head>
      <body className={inter.className}>
        {/* Skip to main content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary-500 focus:text-white focus:font-semibold focus:rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2"
        >
          Ga naar hoofdinhoud
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  )
}
