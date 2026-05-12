import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import HeroCarousel from './components/HeroCarousel'
import TestimonialCarousel from './components/TestimonialCarousel'
import SectionHeading from './components/SectionHeading'
import CTABanner from './components/CTABanner'

export const metadata: Metadata = {
  title: 'Henna Mansion — Luxury Bridal Mehendi, Makeup & Hair Styling',
  description:
    'Premium bridal mehendi, makeup and hair styling by Maimuna Mavi. Book your luxury bridal experience today.',
}

const marqueeItems = [
  'Bridal Mehendi',
  'Luxury Makeup',
  'Hair Styling',
  'Organic Henna',
  'Bridal Packages',
  'Bespoke Designs',
]

const services = [
  {
    title: 'Bridal Mehendi',
    numeral: 'I',
    desc: 'Intricate patterns inspired by Mughal and Rajasthani traditions, crafted with 100% organic henna.',
    img: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80',
    delay: '0',
  },
  {
    title: 'Bridal Makeup',
    numeral: 'II',
    desc: 'From subtle glow to dramatic glamour — makeup that photographs beautifully and lasts all day.',
    img: 'https://images.unsplash.com/photo-1548142813-c348350df52b?w=600&q=80',
    delay: '100',
  },
  {
    title: 'Hair Styling',
    numeral: 'III',
    desc: 'From classic braids adorned with flowers to modern updos, every style is tailored to your vision.',
    img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80',
    delay: '200',
  },
]

const stats = [
  { number: '500+', label: 'Brides Adorned' },
  { number: '10+', label: 'Years of Artistry' },
  { number: '100%', label: 'Organic Products' },
  { number: '4.9★', label: 'Average Rating' },
]

export default function Home() {
  return (
    <>
      {/* Section 1: Hero Carousel */}
      <HeroCarousel />

      {/* Section 2: Marquee Strip */}
      <div className="bg-burgundy py-4 overflow-hidden">
        <style>{`
          @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
          .animate-marquee { animation: marquee 20s linear infinite; }
        `}</style>
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((t, i) => (
            <span key={i} className="text-champagne/80 text-xs tracking-[0.4em] uppercase font-body flex items-center gap-12">
              {t} <span className="text-gold/60">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Section 3: About / Founder */}
      <section className="py-32 bg-bg">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">
          {/* Left col */}
          <div data-aos="fade-right">
            <p className="text-gold text-xs tracking-[0.5em] uppercase font-body mb-4">THE ARTIST</p>
            <hr className="border-t border-gold/40 mb-8 max-w-xs" />
            <h2 className="font-display font-light text-5xl md:text-6xl text-text tracking-wide leading-tight mb-8">
              Meet Maimuna Mavi
            </h2>
            <blockquote className="border-l-2 border-gold pl-6 mb-8">
              <p className="font-display italic text-xl text-muted">
                &ldquo;Every bride deserves to feel like she walked out of a painting.&rdquo;
              </p>
            </blockquote>
            <p className="text-muted text-sm leading-loose font-body mb-10">
              Maimuna Mavi is one of India&apos;s most celebrated bridal artists, with over a decade of experience
              crafting bespoke mehendi designs that blend traditional artistry with contemporary elegance.
            </p>
            <Link
              href="/about"
              className="text-burgundy text-xs tracking-[0.3em] uppercase border-b border-burgundy/40 pb-1 hover:border-burgundy transition-all"
            >
              Discover Her Story →
            </Link>
          </div>

          {/* Right col — 3-image collage */}
          <div data-aos="fade-left" className="relative h-150">
            <Image
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80"
              fill
              alt="Maimuna Mavi - Bridal Artist"
              className="object-cover"
            />
            {/* Stat card — bottom left */}
            <div className="absolute bottom-6 left-6 bg-ivory/95 backdrop-blur p-5 w-52 shadow-xl border border-taupe/20 z-10">
              <p className="font-display text-3xl text-burgundy font-light">500+</p>
              <p className="text-gold text-xs tracking-widest uppercase">Brides Adorned</p>
            </div>
            {/* Second image — top right */}
            <div className="absolute top-6 right-6 w-40 h-52 overflow-hidden border-4 border-ivory z-10">
              <Image
                src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&q=80"
                fill
                alt="Bridal mehendi detail"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Services */}
      <section className="py-32 bg-bg-alt">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="What We Offer"
            title="Our Craft"
            subtitle="Three pillars of luxury bridal artistry"
          />

          <div className="grid lg:grid-cols-3 gap-px mt-20 bg-taupe/20">
            {services.map((service) => (
              <div
                key={service.title}
                data-aos="fade-up"
                data-aos-delay={service.delay}
                className="bg-bg-alt hover:bg-bg transition-colors group"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={service.img}
                    fill
                    alt={service.title}
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-10 text-center">
                  <p className="text-gold/40 font-display text-5xl font-light mb-4">{service.numeral}</p>
                  <h3 className="font-display text-2xl text-text tracking-wide mb-4">{service.title}</h3>
                  <p className="text-muted text-sm leading-loose font-body mb-6">{service.desc}</p>
                  <Link
                    href="/services"
                    className="text-burgundy text-xs tracking-[0.3em] uppercase border-b border-burgundy/30 pb-0.5 hover:border-burgundy transition-all"
                  >
                    Explore →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Full-width editorial image break */}
      <div className="relative h-[70vh]">
        <Image
          src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80"
          fill
          alt="Bridal ceremony"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-text/10" />
      </div>

      {/* Section 6: Gallery Teaser */}
      <section className="py-32 bg-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading label="Portfolio" title="Artistry in Every Detail" />

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3" data-aos="fade-up">
            {/* Tall left image spanning 2 rows */}
            <div className="row-span-2 relative h-full min-h-125 overflow-hidden group col-span-1">
              <Image
                src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80"
                fill
                alt="Bridal mehendi"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* 2 shorter right images */}
            <div className="relative h-60 overflow-hidden group">
              <Image
                src="https://images.unsplash.com/photo-1548142813-c348350df52b?w=600&q=80"
                fill
                alt="Bridal hair"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative h-60 overflow-hidden group">
              <Image
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80"
                fill
                alt="Bridal makeup"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative h-60 overflow-hidden group">
              <Image
                src="https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80"
                fill
                alt="Wedding ceremony"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative h-60 overflow-hidden group">
              <Image
                src="https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=600&q=80"
                fill
                alt="Henna art"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Wide bottom image spanning 2 cols */}
            <div className="relative h-60 overflow-hidden group col-span-2">
              <Image
                src="https://images.unsplash.com/photo-1583736902935-6b52b2b2359e?w=1200&q=80"
                fill
                alt="Bridal mehendi detail"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/gallery"
              className="text-burgundy text-xs tracking-[0.4em] uppercase border-b-2 border-burgundy/30 pb-2 hover:border-burgundy transition-all"
            >
              View Full Portfolio →
            </Link>
          </div>
        </div>
      </section>

      {/* Section 7: Stats Bar */}
      <section className="py-20 bg-burgundy">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              data-aos="zoom-in"
              data-aos-delay={String(i * 100)}
              className={`text-center py-8 ${i < stats.length - 1 ? 'border-r border-champagne/10' : ''}`}
            >
              <p className="font-display text-6xl text-champagne font-light">{stat.number}</p>
              <p className="text-champagne/60 text-xs tracking-[0.3em] uppercase font-body mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 8: Testimonials */}
      <TestimonialCarousel />

      {/* Section 9: CTA Banner */}
      <CTABanner
        headline="Begin Your Bridal Story"
        subtext="Limited dates available. Enquire today to secure your wedding date."
      />
    </>
  )
}
