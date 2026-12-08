import type { Metadata } from 'next'
import Servicios from './Servicios'

export const metadata: Metadata = {
  title: 'Servicios · Clover',
  description:
    'Publicidad en Meta, webs que miden cada consulta, sistemas a medida, reseñas en Google y seguridad digital para negocios que quieren crecer.',
}

export default function Page() {
  return (
    <Servicios />
  )
}
