import type { Metadata } from 'next'
import Pagina from '../../planes/page'

export const metadata: Metadata = {
  title: 'Pricing · Clover',
  description: 'Clear plans with measurable results: landing pages, professional websites, online booking systems and full growth marketing.',
}

export default function Page() {
  return <Pagina />
}
