import Image from 'next/image'

interface PageHeroProps { title: string; subtitle?: string; image: string }

export default function PageHero({ title, subtitle, image }: PageHeroProps) {
  return (
    <section className="relative h-[55vh] min-h-80 flex items-center justify-center overflow-hidden">
      <Image src={image} alt={title} fill style={{objectFit:'cover'}} priority />
      <div className="absolute inset-0 bg-green-dark/55" />
      <div data-aos="fade-up" className="relative z-10 text-center px-6">
        <h1 className="font-display font-light text-5xl md:text-7xl text-white tracking-[0.15em]">{title}</h1>
        {subtitle && <p className="mt-4 font-body text-white/70 text-sm tracking-[0.35em] uppercase">{subtitle}</p>}
      </div>
    </section>
  )
}
