import Image from 'next/image'
import PageHero from '@/app/components/PageHero'
import SectionHeading from '@/app/components/SectionHeading'
import CTABanner from '@/app/components/CTABanner'

export const metadata = {
  title: 'Services — Henna Mansion',
}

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
        image="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=85"
      />

      {/* 2. Service Block 1 — bg-bg, image left */}
      <section className="py-28 bg-bg">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">
          {/* Image left */}
          <div data-aos="fade-right" className="relative h-[580px]">
            <Image
              src="https://images.unsplash.com/photo-1525135850648-b42365991054?w=1000&q=85"
              alt="Bridal Mehendi"
              fill
              className="object-cover"
            />
            <div className="absolute -top-6 -left-6 w-16 h-16 flex items-center justify-center font-display text-white text-2xl font-light z-10" style={{backgroundColor:'#2E5D3F'}}>
              01
            </div>
          </div>
          {/* Text right */}
          <div data-aos="fade-left">
            <SectionHeading center={false} label="Service 01" title="Bridal Mehendi" />
            <p className="text-muted text-sm leading-loose font-body mb-8">
              Our signature bridal mehendi service is a deeply personal experience. We begin with a
              one-on-one consultation to understand your vision, your wedding theme, and the stories
              you wish to tell through your design.
            </p>
            <ul className="space-y-3">
              {[
                'Custom design consultation',
                '100% organic, skin-safe henna',
                'Bridal + family packages available',
                'Pre-wedding and day-of appointments',
              ].map((f) => (
                <li key={f} className="flex items-center gap-3 text-muted text-sm">
                  <span className="text-gold text-xs w-4 shrink-0">✦</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Service Block 2 — bg-bg-alt, text left */}
      <section className="py-28 bg-bg-alt">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">
          {/* Text left */}
          <div data-aos="fade-right">
            <SectionHeading center={false} label="Service 02" title="Makeup & Hair Styling" />
            <p className="text-muted text-sm leading-loose font-body mb-8">
              From the first ray of morning light to the last dance of the evening, our bridal
              makeup and hair styling is designed to make you feel effortlessly beautiful throughout
              your entire wedding day.
            </p>
            <ul className="space-y-3">
              {[
                'Airbrush & HD makeup',
                'Long-wear formulations',
                'Bridal & party hairstyles',
                'Pre-bridal consultations',
              ].map((f) => (
                <li key={f} className="flex items-center gap-3 text-muted text-sm">
                  <span className="text-gold text-xs w-4 shrink-0">✦</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          {/* Image right */}
          <div data-aos="fade-left" className="relative h-[580px]">
            <Image
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1000&q=85"
              alt="Makeup & Hair Styling"
              fill
              className="object-cover"
            />
            <div className="absolute -top-6 -right-6 w-16 h-16 flex items-center justify-center font-display text-white text-2xl font-light z-10" style={{backgroundColor:'#2E5D3F'}}>
              02
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Block 3 — bg-bg, image left */}
      <section className="py-28 bg-bg">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">
          {/* Image left */}
          <div data-aos="fade-right" className="relative h-[580px]">
            <Image
              src="https://images.unsplash.com/photo-1730003873829-09b4b16444c1?w=1000&q=85"
              alt="Organic Henna Products"
              fill
              className="object-cover"
            />
            <div className="absolute -top-6 -left-6 w-16 h-16 flex items-center justify-center font-display text-white text-2xl font-light z-10" style={{backgroundColor:'#2E5D3F'}}>
              03
            </div>
          </div>
          {/* Text right */}
          <div data-aos="fade-left">
            <SectionHeading center={false} label="Service 03" title="Organic Henna Products" />
            <p className="text-muted text-sm leading-loose font-body mb-8">
              Henna Mansion&apos;s organic henna cones and bridal kits are formulated without
              chemicals, PPD, or artificial fragrances. Pure, natural, and safe for all skin types.
            </p>
            <ul className="space-y-3">
              {[
                'No PPD or chemicals',
                'Deep long-lasting stain',
                'Available for purchase & gifting',
                'Bulk orders welcome',
              ].map((f) => (
                <li key={f} className="flex items-center gap-3 text-muted text-sm">
                  <span className="text-gold text-xs w-4 shrink-0">✦</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Packages */}
      <section className="py-32 bg-bg-alt pattern-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Investment"
            title="Our Packages"
            subtitle="Tailored experiences for every bride"
          />
          <div className="grid lg:grid-cols-3 gap-8 mt-16 items-start">
            {/* Silver */}
            <div
              data-aos="zoom-in"
              data-aos-delay="0"
              className="bg-bg border border-border p-12 text-center flex flex-col"
            >
              <span className="text-gold text-xs tracking-[0.4em] uppercase mb-4 block">Silver</span>
              <div className="font-display text-6xl text-text font-light">₹15,000</div>
              <p className="text-muted text-sm mb-8 mt-2">Essential Bridal</p>
              <ul className="flex flex-col flex-1 mb-0">
                {['Bridal Mehendi (both hands)', 'Basic Hair Styling', '1 Hour Makeup', 'Organic Henna Cone'].map((f) => (
                  <li key={f} className="text-muted text-sm py-3 border-b border-border">{f}</li>
                ))}
              </ul>
              <a
                href="/contact"
                className="border border-green text-green w-full py-4 text-xs tracking-widest hover:bg-green hover:text-white transition-all mt-8 block text-center"
              >
                Enquire Now
              </a>
            </div>

            {/* Gold — featured */}
            <div
              data-aos="zoom-in"
              data-aos-delay="150"
              className="p-12 text-center shadow-2xl scale-105 flex flex-col"
              style={{background:'linear-gradient(135deg, #2E5D3F 0%, #1E3D2A 100%)'}}
            >
              <span className="text-white/60 text-xs tracking-[0.4em] uppercase mb-2 block">Gold</span>
              <span className="text-gold text-xs mb-2 block">Most Popular</span>
              <div className="font-display text-6xl text-white font-light">₹35,000</div>
              <p className="text-white/70 text-sm mb-8 mt-2">Complete Bridal</p>
              <ul className="flex flex-col flex-1 mb-0">
                {[
                  'Full Bridal Mehendi',
                  'Airbrush Bridal Makeup',
                  'Bridal Hairstyling',
                  'Pre-Bridal Consultation',
                  'Organic Bridal Kit',
                  'Day-of Touch-up Kit',
                ].map((f) => (
                  <li key={f} className="text-white/70 text-sm py-3 border-b border-white/10">{f}</li>
                ))}
              </ul>
              <a
                href="/contact"
                className="bg-gold text-text w-full py-4 text-xs tracking-widest hover:opacity-90 transition-all mt-8 block text-center"
              >
                Enquire Now
              </a>
            </div>

            {/* Platinum */}
            <div
              data-aos="zoom-in"
              data-aos-delay="300"
              className="bg-bg border border-border p-12 text-center flex flex-col"
            >
              <span className="text-gold text-xs tracking-[0.4em] uppercase mb-4 block">Platinum</span>
              <div className="font-display text-6xl text-text font-light">₹65,000</div>
              <p className="text-muted text-sm mb-8 mt-2">The Mansion Experience</p>
              <ul className="flex flex-col flex-1 mb-0">
                {[
                  'All Gold features',
                  'Family Mehendi (4 persons)',
                  'Engagement Shoot Makeup',
                  'Hair & Makeup Trial',
                  'Premium Organic Kit',
                  'Personal Artist On Call',
                ].map((f) => (
                  <li key={f} className="text-muted text-sm py-3 border-b border-border">{f}</li>
                ))}
              </ul>
              <a
                href="/contact"
                className="border border-green text-green w-full py-4 text-xs tracking-widest hover:bg-green hover:text-white transition-all mt-8 block text-center"
              >
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Process Timeline */}
      <section className="py-32 bg-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading label="How It Works" title="Your Bridal Journey" />
          <div className="max-w-2xl mx-auto mt-16">
            {steps.map((step, i) => (
              <div key={step.number}>
                <div
                  data-aos="fade-up"
                  data-aos-delay={String(i * 100)}
                  className="flex items-start gap-6"
                >
                  <div className="w-14 h-14 rounded-full border-2 border-gold bg-bg flex items-center justify-center font-display text-gold text-2xl shrink-0">
                    {step.number}
                  </div>
                  <div className="pb-2">
                    <h3 className="font-display text-2xl text-text mb-2">{step.title}</h3>
                    <p className="text-muted text-sm leading-loose">{step.desc}</p>
                  </div>
                </div>
                {i < steps.length - 1 && (
                  <div className="border-l-2 border-gold/20 ml-7 h-10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <CTABanner
        headline="Ready to Book Your Bridal Experience?"
        subtext="Limited dates available. Enquire today."
      />
    </>
  )
}
