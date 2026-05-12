import Image from 'next/image'

interface PageHeroProps {
  title: string
  subtitle?: string
  image: string
}

export default function PageHero({ title, subtitle, image }: PageHeroProps) {
  return (
    <section className="relative h-[50vh] min-h-[300px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src={image}
        alt={title}
        fill
        style={{ objectFit: 'cover' }}
        priority
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div
        data-aos="fade-up"
        className="relative z-10 flex flex-col items-center text-center px-6"
      >
        <h1 className="font-display font-light tracking-[0.15em] text-4xl md:text-6xl text-ivory">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 font-body text-muted tracking-widest text-sm uppercase">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
