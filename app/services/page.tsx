import Image from 'next/image'
import PageHero from '@/app/components/PageHero'
import SectionHeading from '@/app/components/SectionHeading'
import CTABanner from '@/app/components/CTABanner'

export const metadata = {
  title: 'Services — Henna Mansion',
  description:
    "Explore Henna Mansion's bridal services: luxury mehendi, airbrush makeup, hair styling, and organic henna products.",
}

const services = [
  {
    bg: 'bg-bg',
    imageLeft: true,
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&q=80',
    imageAlt: 'Bridal Mehendi',
    label: '01',
    title: 'Bridal Mehendi',
    desc: 'Our signature bridal mehendi service is a deeply personal experience. We begin with a one-on-one consultation to understand your vision, your wedding theme, and the stories you wish to tell through your design.',
    features: [
      'Custom design consultation',
      '100% organic, skin-safe henna',
      'Bridal + family mehendi packages',
      'Pre-wedding and day-of appointments',
    ],
  },
  {
    bg: 'bg-bg-alt',
    imageLeft: false,
    image: 'https://images.unsplash.com/photo-1548142813-c348350df52b?w=800&q=80',
    imageAlt: 'Makeup & Hair Styling',
    label: '02',
    title: 'Makeup & Hair Styling',
    desc: 'From the first ray of morning light to the last dance of the evening, our bridal makeup and hair styling is designed to make you feel effortlessly beautiful throughout your entire wedding day.',
    features: [
      'Airbrush & HD makeup techniques',
      'Long-wear formulations',
      'Bridal & party hairstyles',
      'Pre-bridal skin and hair consultations',
    ],
  },
  {
    bg: 'bg-bg',
    imageLeft: true,
    image: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&q=80',
    imageAlt: 'Organic Henna Products',
    label: '03',
    title: 'Organic Henna Products',
    desc: 'Henna Mansion\'s organic henna cones and bridal kits are formulated without chemicals, PPD, or artificial fragrances. Pure, natural, and safe for all skin types.',
    features: [
      'No PPD or harmful chemicals',
      'Deep, long-lasting stain',
      'Available for purchase & gifting',
      'Bulk orders for events welcome',
    ],
  },
]

const packages = [
  {
    badge: 'SILVER',
    badgeStyle: '',
    highlighted: false,
    price: '₹15,000',
    subtitle: 'Essential Bridal',
    borderClass: 'border-green/30',
    features: [
      'Bridal Mehendi (both hands)',
      'Basic Hair Styling',
      '1 Hour Makeup',
      'Organic Henna Cone',
    ],
  },
  {
    badge: 'GOLD',
    badgeStyle: 'bg-gold text-bg',
    highlighted: true,
    price: '₹35,000',
    subtitle: 'Complete Bridal',
    borderClass: 'border-gold',
    features: [
      'Full Bridal Mehendi',
      'Airbrush Bridal Makeup',
      'Bridal Hairstyling',
      'Pre-Bridal Consultation',
      'Organic Bridal Kit',
      'Day-of Touch-up Kit',
    ],
  },
  {
    badge: 'PLATINUM',
    badgeStyle: '',
    highlighted: false,
    price: '₹65,000',
    subtitle: 'The Mansion Experience',
    borderClass: 'border-green/30',
    features: [
      'All Gold features',
      'Family Mehendi (4 persons)',
      'Engagement Shoot Makeup',
      'Hair & Makeup Trial',
      'Premium Organic Kit',
      'Personal Artist On Call',
    ],
  },
]

const steps = [
  {
    number: '1',
    title: 'Initial Enquiry',
    desc: 'Reach out via our contact form or WhatsApp. Tell us about your wedding date and vision.',
  },
  {
    number: '2',
    title: 'Personal Consultation',
    desc: 'We schedule a one-on-one consultation to understand your style, preferences, and wedding theme.',
  },
  {
    number: '3',
    title: 'Your Bridal Session',
    desc: 'On the day, our artist arrives with everything needed. You relax while we create magic.',
  },
  {
    number: '4',
    title: 'Your Perfect Celebration',
    desc: 'Walk into your celebration knowing you look and feel exactly as you dreamed.',
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* 1. Hero */}
      <PageHero
        title="Our Services"
        subtitle="Crafted for the discerning bride"
        image="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80"
      />

      {/* 2. Alternating Service Sections */}
      {services.map((service) => (
        <section key={service.label} className={`py-20 ${service.bg}`}>
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            {service.imageLeft ? (
              <>
                {/* Image left */}
                <div data-aos="fade-right">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={800}
                    height={500}
                    className="w-full h-[500px] object-cover"
                  />
                </div>
                {/* Text right */}
                <div data-aos="fade-left" className="flex flex-col gap-6">
                  <SectionHeading center={false} label={service.label} title={service.title} />
                  <p className="text-muted text-sm leading-relaxed">{service.desc}</p>
                  <ul className="flex flex-col gap-3 mt-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <span className="text-gold text-xs">✦</span>
                        <span className="text-muted text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              <>
                {/* Text left */}
                <div data-aos="fade-right" className="flex flex-col gap-6">
                  <SectionHeading center={false} label={service.label} title={service.title} />
                  <p className="text-muted text-sm leading-relaxed">{service.desc}</p>
                  <ul className="flex flex-col gap-3 mt-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <span className="text-gold text-xs">✦</span>
                        <span className="text-muted text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Image right */}
                <div data-aos="fade-left">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={800}
                    height={500}
                    className="w-full h-[500px] object-cover"
                  />
                </div>
              </>
            )}
          </div>
        </section>
      ))}

      {/* 3. Packages Section */}
      <section className="py-24 bg-bg-alt">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Investment"
            title="Our Packages"
            subtitle="Tailored experiences for every bride"
          />
          <div className="grid lg:grid-cols-3 gap-8 mt-16">
            {packages.map((pkg, i) => (
              <div
                key={pkg.badge}
                data-aos="zoom-in"
                data-aos-delay={i * 150}
                className={`bg-bg border ${pkg.borderClass} p-10 text-center transition-all flex flex-col`}
              >
                {/* Badge */}
                <span
                  className={`text-xs tracking-widest mb-4 inline-block px-3 py-1 ${
                    pkg.badgeStyle
                      ? pkg.badgeStyle
                      : 'border border-green/30 text-muted'
                  }`}
                >
                  {pkg.badge}
                </span>

                {/* Most Popular tag */}
                {pkg.highlighted && (
                  <span className="text-gold text-xs tracking-widest mb-2">Most Popular</span>
                )}

                {/* Price */}
                <div className="font-display text-5xl text-gold mt-2">{pkg.price}</div>
                <div className="text-muted text-sm mb-6 mt-2">{pkg.subtitle}</div>

                {/* Features */}
                <ul className="flex flex-col mb-8 flex-1">
                  {pkg.features.map((f) => (
                    <li key={f} className="text-muted text-sm py-2 border-b border-green/10">
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="/contact"
                  className="w-full border border-gold text-gold py-3 text-xs tracking-widest hover:bg-gold hover:text-bg transition-all text-center block"
                >
                  Enquire Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Process Timeline */}
      <section className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading label="How It Works" title="Your Bridal Journey" />
          <div className="max-w-2xl mx-auto mt-16">
            {steps.map((step, i) => (
              <div key={step.number}>
                <div
                  data-aos="fade-up"
                  data-aos-delay={i * 100}
                  className="flex items-start gap-6"
                >
                  {/* Step number */}
                  <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center font-display text-gold text-xl shrink-0">
                    {step.number}
                  </div>
                  {/* Content */}
                  <div className="pb-2">
                    <h3 className="font-display text-xl text-ivory mb-2">{step.title}</h3>
                    <p className="text-muted text-sm">{step.desc}</p>
                  </div>
                </div>
                {/* Vertical connector line between steps */}
                {i < steps.length - 1 && (
                  <div className="border-l border-gold/20 ml-6 h-8" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <CTABanner
        headline="Ready to Book Your Bridal Experience?"
        subtext="Limited dates available. Enquire today to secure your wedding date."
      />
    </>
  )
}
