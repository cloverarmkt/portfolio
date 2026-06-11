import Image from 'next/image'

const logos = [
  { src: '/logos/papaya-rooms.png', alt: 'Papaya Rooms' },
  { src: '/logos/falafel-cafe.png', alt: 'Falafel Café Sámara' },
  { src: '/logos/samara-wok.png', alt: 'Sámara Wok' },
  { src: '/logos/libra-surfboards.png', alt: 'Libra Surfboards' },
  { src: '/logos/la-pradera.png', alt: 'La Pradera' },
  { src: '/logos/fiesta-latina.png', alt: 'Fiesta Latina Sámara' },
  { src: '/logos/samara-campkids.png', alt: 'Sámara Camp Kids' },
  { src: '/logos/el-farol.png', alt: 'El Farol Restaurante' },
  { src: '/logos/kary-beauty.png', alt: 'Kary Beauty Studio' },
  { src: '/logos/cyc.png', alt: 'C&C' },
  { src: '/logos/draco-games.png', alt: 'Draco Games' },
  { src: '/logos/ee-sports.png', alt: 'EE Sports' },
]

export function LogoMarquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[...logos, ...logos].map((logo, i) => (
          <div key={`${logo.alt}-${i}`} className="marquee-item">
            <Image src={logo.src} alt={logo.alt} width={120} height={64} className="object-contain w-full h-full" />
          </div>
        ))}
      </div>
    </div>
  )
}
