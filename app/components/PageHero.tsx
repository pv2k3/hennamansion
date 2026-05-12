import Image from 'next/image'

interface PageHeroProps {
  title: string
  subtitle?: string
  image: string
}

export default function PageHero({ title, subtitle, image }: PageHeroProps) {
  return (
    <section className="relative h-[60vh] min-h-100 flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src={image}
        alt={title}
        fill
        style={{ objectFit: 'cover' }}
        priority
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-bg-dark/50" />

      {/* Content */}
      <div
        data-aos="fade-up"
        className="relative z-10 flex flex-col items-center text-center px-6"
      >
        <h1 className="font-display font-light tracking-[0.2em] text-5xl md:text-7xl text-ivory">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 font-body text-champagne/80 tracking-[0.4em] text-sm uppercase">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
