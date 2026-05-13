import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import HeroCarousel from './components/HeroCarousel'
import TestimonialCarousel from './components/TestimonialCarousel'
import CTABanner from './components/CTABanner'

export const metadata: Metadata = {
  title: 'Henna Mansion — Luxury Bridal Mehendi, Makeup & Hair Styling',
  description: 'Premium bridal mehendi, makeup and hair styling by Maimuna Mavi.',
}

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

      {/* Section 2: Heritage / About */}
      <section className="py-20 bg-bg">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left col */}
          <div data-aos="fade-right">
            <p className="font-body text-gold text-xs tracking-[0.4em] uppercase mb-3">A Heritage of Hospitality</p>
            <hr className="gold-rule mb-5" style={{ maxWidth: '60px' }} />
            <h2 className="font-display font-light text-4xl md:text-5xl text-green tracking-wide leading-snug mb-6">
              Crafting Memories,<br />One Bride at a Time
            </h2>
            <p className="font-body text-muted text-sm leading-relaxed mb-8">
              Henna Mansion embodies the perfect blend of traditional Indian artistry and contemporary luxury. Nestled in a world of elegance, our studio offers an unparalleled experience for celebrations, ceremonies, and unforgettable bridal transformations.
            </p>
            <p className="font-body text-muted text-sm leading-relaxed mb-8">
              Each service is thoughtfully designed to reflect the richness of Indian heritage while providing modern artistry that caters to the discerning bride.
            </p>

            {/* 4 feature blocks */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { title: 'Heritage Artistry', desc: 'Traditional Indian design' },
                { title: 'Luxury Experience', desc: 'Modern comfort & elegance' },
                { title: 'Expert Artist', desc: 'Dedicated bridal specialist' },
                { title: 'Memorable Service', desc: 'Unforgettable celebrations' },
              ].map((block) => (
                <div key={block.title} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{backgroundColor:'#E8F0EB'}}>
                    <span className="text-green text-sm">✓</span>
                  </div>
                  <div>
                    <p className="font-body text-text text-sm font-medium">{block.title}</p>
                    <p className="font-body text-muted text-xs mt-0.5">{block.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="inline-block font-body border border-gold text-gold px-8 py-3 text-xs tracking-[0.3em] uppercase hover:bg-gold hover:text-white transition-all"
            >
              Get in Touch
            </Link>
          </div>

          {/* Right col — overlapping image collage */}
          <div data-aos="fade-left">
            <div className="relative h-125">
              {/* Main large image — right side, full height */}
              <div className="absolute right-0 top-0 w-3/4 h-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=85"
                  fill
                  alt="Bridal portrait"
                  className="object-cover"
                />
              </div>
              {/* Second image — left, top, overlapping */}
              <div className="absolute left-0 top-8 w-2/5 h-52 overflow-hidden border-4 border-white shadow-lg z-10">
                <Image
                  src="https://images.unsplash.com/photo-1525135850648-b42365991054?w=500&q=85"
                  fill
                  alt="Bridal mehendi"
                  className="object-cover"
                />
              </div>
              {/* Third image — left, bottom */}
              <div className="absolute left-4 bottom-8 w-2/5 h-48 overflow-hidden border-4 border-white shadow-lg z-10">
                <Image
                  src="https://images.unsplash.com/photo-1730003873829-09b4b16444c1?w=500&q=85"
                  fill
                  alt="Henna art on hands"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Experience Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="font-display font-light text-4xl md:text-5xl text-green tracking-wide">
              Experience Henna Mansion
            </h2>
            <p className="font-body text-muted text-sm mt-3">
              A visual journey through our elegant services and stunning artistry
            </p>
            <hr className="gold-rule mt-4" style={{ maxWidth: '80px', margin: '1rem auto 0' }} />
          </div>

          <div className="grid grid-cols-4 gap-3 mt-10">
            {/* Row 1 */}
            <div className="col-span-2 relative h-64 overflow-hidden group" data-aos="fade-up" data-aos-delay="0">
              <Image
                src="https://images.unsplash.com/photo-1730003873829-09b4b16444c1?w=900&q=85"
                fill
                alt="Bridal mehendi art"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="col-span-1 relative h-64 overflow-hidden group" data-aos="fade-up" data-aos-delay="100">
              <Image
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=85"
                fill
                alt="Bridal makeup"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="col-span-1 relative h-64 overflow-hidden group" data-aos="fade-up" data-aos-delay="150">
              <Image
                src="https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=85"
                fill
                alt="Wedding ceremony"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            {/* Row 2 */}
            <div className="col-span-1 relative h-60 overflow-hidden group" data-aos="fade-up" data-aos-delay="50">
              <Image
                src="https://images.unsplash.com/photo-1525135850648-b42365991054?w=600&q=85"
                fill
                alt="Henna hands"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="col-span-1 relative h-60 overflow-hidden group" data-aos="fade-up" data-aos-delay="100">
              <Image
                src="https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=600&q=85"
                fill
                alt="Bridal hair"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="col-span-2 relative h-60 overflow-hidden group" data-aos="fade-up" data-aos-delay="150">
              <Image
                src="https://images.unsplash.com/photo-1529636798458-92182e662485?w=900&q=85"
                fill
                alt="Bridal portrait"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="text-center mt-8">
            <Link
              href="/gallery"
              className="font-body text-green text-xs tracking-[0.3em] uppercase border-b border-green/40 pb-1 hover:border-green transition-all"
            >
              View Full Gallery →
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4: Services / Facilities */}
      <section className="py-20" style={{background:'linear-gradient(135deg, #1E3D2A 0%, #2E5D3F 100%)'}}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div data-aos="fade-up" className="text-center mb-14">
            <h2 className="font-display font-light text-4xl md:text-5xl text-white tracking-wide">Our Services</h2>
            <p className="font-body text-white/55 text-sm mt-4 max-w-2xl mx-auto leading-relaxed">
              Experience world-class artistry designed to elevate every moment of your celebration. From intricate mehendi to stunning makeup, we provide everything for an exceptional experience.
            </p>
            <div className="w-16 h-px mx-auto mt-6" style={{ background: 'rgba(196,154,60,0.5)' }} />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              {
                img: 'https://images.unsplash.com/photo-1525135850648-b42365991054?w=200&q=80',
                alt: 'Bridal Mehendi',
                title: 'Bridal Mehendi',
                desc: 'Intricate patterns crafted with 100% organic henna for the modern bride',
                delay: '0',
              },
              {
                img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&q=80',
                alt: 'Grand Makeup',
                title: 'Bridal Makeup',
                desc: 'Elegant airbrush makeup techniques that last from ceremony to celebration',
                delay: '100',
              },
              {
                img: 'https://images.unsplash.com/photo-1730003873829-09b4b16444c1?w=200&q=80',
                alt: 'Organic Henna',
                title: 'Organic Henna',
                desc: 'Pure, chemical-free henna products sourced directly from Rajasthan',
                delay: '200',
              },
              {
                img: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=200&q=80',
                alt: 'Hair Styling',
                title: 'Hair Styling',
                desc: 'Bespoke hairstyling from traditional to contemporary for every occasion',
                delay: '300',
              },
            ].map((card) => (
              <div
                key={card.title}
                data-aos="zoom-in"
                data-aos-delay={card.delay}
                className="bg-white/5 border border-white/10 p-8 text-center hover:bg-white/10 transition-colors"
              >
                <div className="w-16 h-16 rounded-full mx-auto mb-5 overflow-hidden border-2 border-gold/40 relative">
                  <Image src={card.img} fill alt={card.alt} className="object-cover" />
                </div>
                <h3 className="font-display text-xl text-white font-light mb-2">{card.title}</h3>
                <p className="font-body text-white/50 text-xs leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

          <Link
            href="/services"
            className="inline-block font-body border border-gold text-gold px-10 py-4 text-xs tracking-[0.35em] uppercase hover:bg-gold hover:text-white transition-all"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* Section 5: Stats Row */}
      <section className="py-16" style={{background:'linear-gradient(135deg, #2E5D3F 0%, #1E3D2A 100%)'}}>
        <div className="grid grid-cols-2 md:grid-cols-4 max-w-5xl mx-auto px-6">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              data-aos="zoom-in"
              data-aos-delay={String(i * 100)}
              className={`text-center py-8 ${i < stats.length - 1 ? 'border-r border-white/15' : ''}`}
            >
              <p className="font-display text-5xl text-gold font-light">{stat.number}</p>
              <p className="font-body text-white/60 text-xs tracking-[0.3em] uppercase mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Decorative image banner */}
      <div className="relative h-72 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=85"
          fill alt="Indian wedding celebration" className="object-cover object-center"
        />
        <div className="absolute inset-0" style={{background: 'linear-gradient(to right, rgba(30,61,42,0.85) 0%, rgba(30,61,42,0.4) 50%, rgba(30,61,42,0.1) 100%)'}} />
        <div className="relative z-10 h-full flex items-center px-12 md:px-24">
          <div>
            <p className="font-body text-xs tracking-[0.5em] uppercase mb-3" style={{color:'#E8C56A'}}>The Henna Mansion Promise</p>
            <h3 className="font-display font-light text-4xl md:text-5xl text-white tracking-wide max-w-lg leading-snug">
              Every Bride. Every Detail. Perfectly Crafted.
            </h3>
          </div>
        </div>
      </div>

      {/* Section 6: Testimonials */}
      <TestimonialCarousel />

      {/* Section 7: CTA Banner */}
      <CTABanner
        headline="Begin Your Bridal Story"
        subtext="Limited dates available. Enquire today to secure your wedding date."
        buttonText="Book a Consultation"
      />
    </>
  )
}
