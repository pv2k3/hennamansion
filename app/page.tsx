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

const services = [
  {
    icon: '✦',
    title: 'Bridal Mehendi',
    desc: 'Intricate patterns inspired by Mughal and Rajasthani traditions, crafted with 100% organic henna.',
    delay: '0',
  },
  {
    icon: '◈',
    title: 'Bridal Makeup',
    desc: 'From subtle glow to dramatic glamour — makeup that photographs beautifully and lasts all day.',
    delay: '100',
  },
  {
    icon: '◉',
    title: 'Hair Styling',
    desc: 'From classic braids adorned with flowers to modern updos, every style is tailored to your vision.',
    delay: '200',
  },
]

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80',
    alt: 'Bridal mehendi close-up',
  },
  {
    src: 'https://images.unsplash.com/photo-1548142813-c348350df52b?w=600&q=80',
    alt: 'Bridal portrait',
  },
  {
    src: 'https://images.unsplash.com/photo-1583736902935-6b52b2b2359e?w=600&q=80',
    alt: 'Henna hand art',
  },
  {
    src: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80',
    alt: 'Bridal makeup artist',
  },
  {
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80',
    alt: 'Wedding ceremony',
  },
  {
    src: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=600&q=80',
    alt: 'Bridal jewellery detail',
  },
]

export default function Home() {
  return (
    <>
      {/* 1. Hero Carousel */}
      <HeroCarousel />

      {/* 2. About Snippet */}
      <section className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div data-aos="fade-right">
            <SectionHeading
              label="Our Story"
              title="Meet Maimuna Mavi"
              center={false}
            />
            <p className="font-body text-muted text-sm leading-relaxed mt-8 max-w-lg">
              Maimuna Mavi is one of India&apos;s most celebrated bridal artists, with
              over a decade of experience crafting bespoke mehendi designs that blend
              traditional artistry with contemporary elegance. Each design tells the
              story of the bride who wears it.
            </p>
            <Link
              href="/about"
              className="inline-block mt-6 font-body text-gold text-sm tracking-widest hover:opacity-70 transition-opacity"
            >
              Discover Her Story →
            </Link>
          </div>

          {/* Right */}
          <div data-aos="fade-left">
            <Image
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80"
              width={600}
              height={700}
              className="w-full h-125 object-cover"
              alt="Maimuna Mavi - Bridal Artist"
            />
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="py-24 bg-bg-alt">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="What We Offer"
            title="Our Services"
            subtitle="From bridal mehendi to complete makeovers, every service is crafted with care"
          />

          <div className="grid lg:grid-cols-3 gap-8 mt-16">
            {services.map((service) => (
              <div
                key={service.title}
                data-aos="zoom-in"
                data-aos-delay={service.delay}
                className="bg-bg border border-green/20 p-10 hover:border-gold/40 transition-all"
              >
                <p className="text-gold text-3xl mb-6" aria-hidden="true">
                  {service.icon}
                </p>
                <h3 className="font-display text-2xl text-ivory mb-4">
                  {service.title}
                </h3>
                <p className="font-body text-muted text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Gallery Teaser */}
      <section className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading label="Portfolio" title="Artistry in Every Detail" />

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-12">
            {galleryImages.map((img, i) => (
              <div
                key={img.src}
                data-aos="fade-up"
                data-aos-delay={String(i * 50)}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={400}
                  height={400}
                  className="w-full h-48 md:h-64 object-cover"
                />
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-10">
            <Link
              href="/gallery"
              className="font-body text-gold tracking-widest text-sm border-b border-gold/40 pb-1 hover:border-gold transition-all"
            >
              View Full Gallery →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Testimonials */}
      <TestimonialCarousel />

      {/* 6. CTA Banner */}
      <CTABanner
        headline="Ready to Begin Your Bridal Journey?"
        subtext="Let us craft your perfect bridal look. Book a consultation today."
      />
    </>
  )
}
