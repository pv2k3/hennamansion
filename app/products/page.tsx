import Image from 'next/image'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import CTABanner from '../components/CTABanner'

export const metadata = {
  title: 'Organic Products — Henna Mansion',
}

const products = [
  {
    image: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=600&q=80',
    name: 'Organic Henna Cone',
    desc: 'Our signature organic henna cone delivers rich, dark stains without any harmful chemicals. Perfect for professional artists and home use.',
    badge: 'Bestseller',
  },
  {
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80',
    name: 'Bridal Mehendi Kit',
    desc: 'The complete bridal kit includes 6 organic cones, an aftercare oil, and a design inspiration booklet. Everything your artist needs.',
    badge: 'New',
  },
  {
    image: 'https://images.unsplash.com/photo-1548142813-c348350df52b?w=600&q=80',
    name: 'Natural Henna Powder',
    desc: '100% pure, sifted henna powder sourced from Rajasthan. Mix with lemon juice and essential oils for a potent, aromatic paste.',
    badge: null,
  },
  {
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80',
    name: 'Aftercare Glow Oil',
    desc: 'A blend of eucalyptus, lavender, and coconut oil to seal your henna design and enhance the depth of colour. Apply after cone removal.',
    badge: null,
  },
  {
    image: 'https://images.unsplash.com/photo-1583736902935-6b52b2b2359e?w=600&q=80',
    name: 'Family Mehendi Set',
    desc: 'A curated set of 12 organic cones ideal for pre-wedding functions. Enough for the whole family to celebrate.',
    badge: 'Popular',
  },
  {
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80',
    name: 'Artisan Gift Box',
    desc: 'A beautifully packaged gift set featuring 3 organic cones, aftercare oil, and a luxury pouch. Perfect for bridal gifts and favours.',
    badge: 'Limited',
  },
]

const features = [
  {
    icon: '🌿',
    title: 'Zero Harmful Chemicals',
    desc: 'Our formulas contain absolutely no PPD, bleach, or synthetic dyes. Safe for sensitive skin and expectant mothers.',
  },
  {
    icon: '✦',
    title: 'Rajasthani Sourced',
    desc: 'We partner directly with henna farmers in Rajasthan, ensuring the freshest, most potent leaves are used in every product.',
  },
  {
    icon: '◈',
    title: 'Deeper, Richer Stains',
    desc: 'Organic henna, when prepared correctly, produces darker and longer-lasting stains than any chemical alternative.',
  },
]

function getBadgeClass(badge: string) {
  if (badge === 'Popular') return 'bg-gold text-text'
  return 'bg-burgundy text-champagne'
}

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Organic Products"
        subtitle="Nature's finest, for your skin"
        image="https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=1920&q=80"
      />

      {/* Brand Story */}
      <section className="py-24 bg-bg">
        <div className="max-w-3xl mx-auto text-center px-6" data-aos="fade-up">
          <SectionHeading label="Our Promise" title="Pure. Natural. Radiant." />
          <p className="font-body text-muted text-sm leading-relaxed mt-8">
            Every product at Henna Mansion is formulated with the belief that your skin deserves
            nothing but the finest nature has to offer. Free from PPD, chemicals, and artificial
            fragrances — our organic henna and beauty products are crafted for the discerning bride.
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-32 bg-bg-alt">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading label="Shop" title="Our Collection" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {products.map((product, i) => (
              <div
                key={product.name}
                data-aos="zoom-in"
                data-aos-delay={String((i % 3) * 100)}
                className="bg-bg border border-taupe/20 hover:border-burgundy/30 hover:shadow-lg transition-all overflow-hidden"
              >
                <div className="relative h-64">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8">
                  {product.badge && (
                    <span
                      className={`inline-block text-xs tracking-widest px-3 py-1 mb-3 ${getBadgeClass(product.badge)}`}
                    >
                      {product.badge}
                    </span>
                  )}
                  <h3 className="font-display text-xl text-text mb-3">{product.name}</h3>
                  <p className="text-muted text-sm leading-relaxed mb-6">{product.desc}</p>
                  <a
                    href="/contact"
                    className="block w-full border border-burgundy text-burgundy py-3 text-xs tracking-widest hover:bg-burgundy hover:text-ivory transition-all text-center"
                  >
                    Enquire Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-width image break */}
      <div className="relative h-[40vh]">
        <Image
          src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1920&q=80"
          alt="Henna artistry"
          fill
          className="object-cover"
        />
      </div>

      {/* Why Organic */}
      <section className="py-32 bg-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading label="Our Difference" title="Why Choose Organic?" />
          <div className="grid lg:grid-cols-3 gap-8 mt-16">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                data-aos="fade-up"
                data-aos-delay={String(i * 100)}
                className="text-center"
              >
                <div className="text-burgundy text-4xl mb-6">{feature.icon}</div>
                <h3 className="font-display text-2xl text-text mb-4">{feature.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        headline="Enquire About Our Products"
        subtext="Available for individual purchase, bulk orders, and wedding favours."
        buttonText="Get in Touch"
      />
    </>
  )
}
