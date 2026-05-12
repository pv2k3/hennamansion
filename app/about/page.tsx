import Image from 'next/image'
import PageHero from '@/app/components/PageHero'
import SectionHeading from '@/app/components/SectionHeading'
import CTABanner from '@/app/components/CTABanner'

export const metadata = {
  title: 'About Maimuna Mavi — Henna Mansion',
  description:
    'Learn about Maimuna Mavi, founder of Henna Mansion, and her journey as a luxury bridal mehendi and makeup artist.',
}

const stats = [
  { number: '500+', label: 'Brides Adorned' },
  { number: '10+', label: 'Years of Experience' },
  { number: '100%', label: 'Organic Products' },
]

const values = [
  {
    symbol: '❋',
    title: 'Heritage',
    desc: 'Rooted in centuries of Indian bridal tradition, every design honours the art forms passed down through generations.',
  },
  {
    symbol: '✦',
    title: 'Luxury',
    desc: 'We believe every bride deserves an experience that is unhurried, personalised, and utterly indulgent.',
  },
  {
    symbol: '◈',
    title: 'Care',
    desc: 'From the organic ingredients in our henna to the patience in our consultations — care is at the heart of everything we do.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* 1. Hero */}
      <PageHero
        title="Our Story"
        subtitle="The art behind every bride's dream"
        image="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1920&q=80"
      />

      {/* 2. Story Section */}
      <section className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — image */}
          <div data-aos="fade-right">
            <Image
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80"
              alt="Maimuna Mavi"
              width={600}
              height={700}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right — text */}
          <div data-aos="fade-left" className="flex flex-col gap-6">
            <SectionHeading center={false} label="Founder" title="Maimuna Mavi" />
            <p className="text-muted text-sm leading-relaxed">
              Maimuna Mavi founded Henna Mansion with a singular vision: to bring world-class
              bridal artistry to every bride who deserves to feel extraordinary on her most
              important day.
            </p>
            <p className="text-muted text-sm leading-relaxed">
              With over a decade of experience and hundreds of brides adorned, Maimuna has
              developed a signature style that seamlessly blends the richness of Mughal artistry,
              the delicacy of Rajasthani motifs, and the sophistication of contemporary bridal
              aesthetics.
            </p>
            <p className="text-muted text-sm leading-relaxed">
              Every consultation is personal. Every design is unique. Every bride leaves Henna
              Mansion feeling like royalty.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Stats Row */}
      <section className="py-16 bg-bg-alt">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              data-aos="zoom-in"
              data-aos-delay={i * 100}
              className={`flex flex-col items-center text-center py-8 md:py-0 ${
                i > 0
                  ? 'md:border-l md:border-gold/30'
                  : ''
              }`}
            >
              <span className="font-display text-5xl text-gold">{stat.number}</span>
              <span className="text-muted text-sm tracking-widest uppercase mt-3">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Values Section */}
      <section className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading label="Our Philosophy" title="The Pillars of Henna Mansion" />
          <div className="grid lg:grid-cols-3 gap-8 mt-16">
            {values.map((v, i) => (
              <div
                key={v.title}
                data-aos="zoom-in"
                data-aos-delay={i * 100}
                className="border border-green/20 bg-bg-alt p-10 text-center hover:border-gold/30 transition-all"
              >
                <div className="text-gold text-4xl mb-4">{v.symbol}</div>
                <h3 className="font-display text-2xl text-ivory mb-4">{v.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <CTABanner
        headline="Begin Your Bridal Journey"
        subtext="Book a personal consultation with Maimuna today."
        buttonText="Book a Consultation"
      />
    </>
  )
}
