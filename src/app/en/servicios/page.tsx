import type { Metadata } from 'next'
import Pagina from '../../servicios/Servicios'

export const metadata: Metadata = {
  title: 'Services · Clover',
  description: 'Meta advertising, websites that track every inquiry, custom software, Google reviews and digital security for growing businesses.',
}

export default function Page() {
  return <Pagina />
}
