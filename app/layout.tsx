import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'THE FASHION MAVERICK - Fashion Influencer Portfolio',
  description: 'Bridging street style with editorial excellence, creating campaigns that resonate with the modern consumer. Book collaborations with The Fashion Maverick.',
  keywords: 'fashion influencer, brand collaboration, sustainable fashion, editorial style, fashion campaigns',
  authors: [{ name: 'The Fashion Maverick' }],
  creator: 'The Fashion Maverick',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://thefashionmaverick.com',
    title: 'THE FASHION MAVERICK - Fashion Influencer Portfolio',
    description: 'Bridging street style with editorial excellence, creating campaigns that resonate with the modern consumer.',
    siteName: 'THE FASHION MAVERICK',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'THE FASHION MAVERICK - Fashion Influencer Portfolio',
    description: 'Bridging street style with editorial excellence, creating campaigns that resonate with the modern consumer.',
  },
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.className} antialiased bg-brand-light dark:bg-brand-dark text-brand-dark dark:text-brand-light`}>
        <Nav />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
