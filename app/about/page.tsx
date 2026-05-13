import Image from 'next/image'
import PageHero from '@/app/components/PageHero'
import SectionHeading from '@/app/components/SectionHeading'
import CTABanner from '@/app/components/CTABanner'

export const metadata = {
  title: 'About Maimuna Mavi — Henna Mansion',
  description: 'Learn about Maimuna Mavi, founder of Henna Mansion.',
}

const stats = [
  { number: '500+', label: 'Brides Adorned' },
  { number: '10+', label: 'Years of Artistry' },
  { number: '100%', label: 'Organic' },
  { number: '4.9★', label: 'Average Rating' },
]

const values = [
  {
    symbol: '❋',
    title: 'Heritage',
    desc: 'Rooted in centuries of Indian bridal tradition, every design honours the art forms passed down through generations.',
    image: 'https://images.unsplash.com/photo-1525135850648-b42365991054?w=700&q=85',
    delay: '0',
  },
  {
    symbol: '✦',
    title: 'Luxury',
    desc: 'We believe every bride deserves an experience that is unhurried, personalised, and utterly indulgent.',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700&q=85',
    delay: '150',
  },
  {
    symbol: '◈',
    title: 'Care',
    desc: 'From the organic ingredients in our henna to the patience in our consultations — care is at the heart of everything we do.',
    image: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=700&q=85',
    delay: '300',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* 1. Hero */}
      <PageHero
        title="Our Story"
        subtitle="The art behind every bride's dream"
        image="https://images.unsplash.com/photo-1730003873829-09b4b16444c1?w=1920&q=85"
      />

      {/* 2. Story Section */}
      <section className="py-32 bg-bg">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-24 items-center">
          {/* Left — stacked image collage */}
          <div data-aos="fade-right" className="relative pb-10 pr-10">
            <div className="relative h-[550px]">
              <Image
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=85"
                alt="Maimuna Mavi at work"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-52 h-64 border-4 border-white shadow-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1525135850648-b42365991054?w=500&q=85"
                alt="Bridal mehendi detail"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right — text */}
          <div data-aos="fade-left">
            <p className="text-gold text-xs tracking-[0.5em] uppercase font-body mb-4">Founder</p>
            <h2 className="font-display font-light text-5xl text-text tracking-wide mb-8">
              Maimuna Mavi
            </h2>
            <blockquote className="border-l-2 border-gold pl-6 mb-8 font-display italic text-xl text-muted">
              "I don't just apply henna — I tell your love story through art."
            </blockquote>
            <p className="text-muted text-sm leading-loose font-body mb-5">
              Maimuna Mavi founded Henna Mansion with a singular vision: to bring world-class bridal
              artistry to every bride who deserves to feel extraordinary on her most important day.
            </p>
            <p className="text-muted text-sm leading-loose font-body mb-5">
              With over a decade of experience and hundreds of brides adorned, Maimuna has developed
              a signature style that seamlessly blends the richness of Mughal artistry with
              contemporary bridal aesthetics.
            </p>
            <p className="text-muted text-sm leading-loose font-body">
              Every consultation is personal. Every design is unique. Every bride leaves Henna
              Mansion feeling like royalty.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Full-width image */}
      <div className="relative h-[50vh]">
        <Image
          src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=85"
          alt="Bridal celebration"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-text/5" />
      </div>

      {/* 4. Stats */}
      <section className="py-24" style={{background:'linear-gradient(135deg, #2E5D3F 0%, #1E3D2A 100%)'}}>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              data-aos="zoom-in"
              data-aos-delay={String(i * 100)}
              className="text-center"
            >
              <span className="font-display text-6xl text-gold font-light block">
                {stat.number}
              </span>
              <span className="text-white/60 text-xs tracking-[0.3em] uppercase mt-2 block">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Values */}
      <section className="py-32 bg-bg-alt pattern-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading label="Our Philosophy" title="The Pillars of Henna Mansion" />
          <div className="grid lg:grid-cols-3 gap-8 mt-16">
            {values.map((v) => (
              <div
                key={v.title}
                data-aos="fade-up"
                data-aos-delay={v.delay}
                className="overflow-hidden border border-border"
              >
                <div className="relative h-64">
                  <Image src={v.image} alt={v.title} fill className="object-cover" />
                </div>
                <div className="p-8 bg-bg">
                  <div className="text-gold text-3xl mb-4">{v.symbol}</div>
                  <h3 className="font-display text-2xl text-text mb-3">{v.title}</h3>
                  <p className="text-muted text-sm leading-loose">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <CTABanner
        headline="Begin Your Bridal Journey"
        subtext="Book a personal consultation with Maimuna today."
        buttonText="Book a Consultation"
      />
    </>
  )
}
