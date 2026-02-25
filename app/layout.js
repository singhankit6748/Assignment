import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  metadataBase: new URL('https://zentriva.com'),
  title: {
    default: 'Zentriva - AI Development Company in India | Custom Software Solutions',
    template: '%s | Zentriva Technologies'
  },
  description: 'Leading AI development company in India specializing in custom software development, SaaS solutions, and machine learning. Serving startups and enterprises globally with scalable AI solutions.',
  keywords: ['AI development company in India', 'custom software development company', 'machine learning solutions', 'SaaS development company', 'AI solutions provider', 'software development India'],
  authors: [{ name: 'Zentriva Technologies' }],
  creator: 'Zentriva Technologies',
  publisher: 'Zentriva Technologies',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://zentriva.com',
    siteName: 'Zentriva Technologies',
    title: 'Zentriva - AI Development Company in India | Custom Software Solutions',
    description: 'Leading AI development company in India specializing in custom software development, SaaS solutions, and machine learning.',
    images: [{
      url: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3',
      width: 1200,
      height: 630,
      alt: 'Zentriva - AI Development Company'
    }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zentriva - AI Development Company in India',
    description: 'Leading AI development company in India specializing in custom software development and SaaS solutions.',
    images: ['https://images.unsplash.com/photo-1607799279861-4dd421887fb3']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  verification: {
    google: 'your-google-verification-code'
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Zentriva Technologies',
              description: 'AI development company in India providing custom software development, SaaS solutions, and machine learning services.',
              url: 'https://zentriva.com',
              logo: 'https://zentriva.com/logo.png',
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'IN'
              },
              sameAs: [
                'https://www.linkedin.com/company/zentriva',
                'https://twitter.com/zentriva'
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'Sales',
                email: 'hello@zentriva.com'
              }
            })
          }}
        />
      </head>
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}