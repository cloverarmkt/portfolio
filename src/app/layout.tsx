import type { Metadata } from 'next'
import { Inter, Inter_Tight } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFloating from '@/components/WhatsAppFloating'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'], display: 'swap' })
const titulos = Inter_Tight({ subsets: ['latin'], weight: ['700', '800'], display: 'swap', variable: '--font-titulos' })

export const metadata: Metadata = {
  title: 'Clover · Agencia de marketing, diseño y tecnología',
  description: 'Agencia digital para negocios de todo el mundo: publicidad en Meta, webs, sistemas a medida, marca y presencia digital. Todo medido y bajo un mismo techo.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body className={`${inter.className} ${titulos.variable}`}>
        <Navbar />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
        <WhatsAppFloating />
        <Script src="/contador.js" data-sitio="clover" data-url="https://contador-sitios.clovermarketingdesign.workers.dev" strategy="afterInteractive" />
      </body>
    </html>
  )
}
