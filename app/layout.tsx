import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'
import AOSInit from './components/AOSInit'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const jost = Jost({
  variable: '--font-jost',
  subsets: ['latin'],
  weight: ['300', '400'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Henna Mansion — Luxury Bridal Mehendi, Makeup & Hair',
  description:
    'Henna Mansion is a premium Indian bridal studio offering bespoke mehendi artistry, bridal makeup, and hair styling for the modern South Asian bride.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      style={
        {
          '--font-display': `var(${cormorant.variable})`,
          '--font-body': `var(${jost.variable})`,
        } as React.CSSProperties
      }
      className={`${cormorant.variable} ${jost.variable}`}
    >
      <body>
        <AOSInit />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
