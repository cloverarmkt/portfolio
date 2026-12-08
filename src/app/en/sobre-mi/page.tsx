import type { Metadata } from 'next'
import Pagina from '../../sobre-mi/page'

export const metadata: Metadata = {
  title: 'About · Clover',
  description: 'Clover is a full-service marketing, design and technology agency working remotely with businesses around the world.',
}

export default function Page() {
  return <Pagina />
}
