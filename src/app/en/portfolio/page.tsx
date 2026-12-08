import type { Metadata } from 'next'
import Pagina from '../../portfolio/page'

export const metadata: Metadata = {
  title: 'Work · Clover',
  description: 'Websites, campaigns, content, brands and software for businesses across industries and countries.',
}

export default function Page() {
  return <Pagina />
}
