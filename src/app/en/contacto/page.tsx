import type { Metadata } from 'next'
import Pagina from '../../contacto/page'

export const metadata: Metadata = {
  title: 'Contact · Clover',
  description: 'Tell us about your project. Message us on WhatsApp or email and get a clear proposal.',
}

export default function Page() {
  return <Pagina />
}
