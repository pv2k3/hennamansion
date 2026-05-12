'use client'

import { useState } from 'react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import CTABanner from '../components/CTABanner'

const faqs = [
  {
    q: 'How far in advance should I book?',
    a: 'We recommend booking at least 3–6 months before your wedding date, especially for peak season (October–February). This ensures your preferred date is secured.',
  },
  {
    q: 'Do you travel for weddings outside Lucknow?',
    a: 'Yes! Maimuna and her team travel across India and internationally. Travel and accommodation costs are additional and discussed during consultation.',
  },
  {
    q: 'What is the difference between your packages?',
    a: 'Our packages are tiered by the range of services included. The Silver package covers essentials, Gold includes a complete bridal transformation, and Platinum is our most luxurious all-inclusive experience.',
  },
  {
    q: 'Are your henna products safe for sensitive skin?',
    a: 'Absolutely. All our henna products are 100% organic, PPD-free, and safe for sensitive skin. We recommend a patch test 24 hours before application for first-time clients.',
  },
  {
    q: 'Can I see more of your work before booking?',
    a: "Of course! Visit our Gallery page or follow us on Instagram @HennaMansion for our latest work. We're happy to share our portfolio during your consultation.",
  },
]

const contactItems = [
  { icon: '📍', label: 'Our Studio', value: 'Lucknow, Uttar Pradesh, India' },
  { icon: '📞', label: 'Phone & WhatsApp', value: '+91 98765 43210' },
  { icon: '✉', label: 'Email', value: 'info@hennamansion.com' },
  { icon: '🕐', label: 'Studio Hours', value: 'Monday–Saturday: 10am–7pm' },
]

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const newErrors: Record<string, string> = {}
    if (!form.name.trim()) newErrors.name = 'Name is required.'
    if (!form.email.trim()) newErrors.email = 'Email is required.'
    if (!form.phone.trim()) newErrors.phone = 'Phone is required.'
    if (!form.service || form.service === '') newErrors.service = 'Please select a service.'
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setSubmitted(true)
  }

  const inputClass =
    'bg-ivory border border-taupe/30 focus:border-burgundy text-text px-4 py-3 w-full outline-none transition-all text-sm'
  const labelClass = 'block text-muted text-xs tracking-[0.3em] uppercase font-body mb-2'

  return (
    <>
      <PageHero
        title="Get in Touch"
        subtitle="Let's create something beautiful together"
        image="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1920&q=80"
      />

      {/* Contact + Form */}
      <section className="py-32 bg-bg">
        <div className="grid lg:grid-cols-2 gap-16 max-w-7xl mx-auto px-6">
          {/* Left: Contact Info */}
          <div data-aos="fade-right">
            <SectionHeading
              center={false}
              label="Reach Us"
              title="We'd Love to Hear From You"
            />
            <div className="mt-10">
              {contactItems.map((item) => (
                <div key={item.label} className="flex items-start gap-4 mb-8">
                  <span className="text-burgundy text-xl mt-0.5">{item.icon}</span>
                  <div>
                    <p className="font-body text-xs tracking-widest uppercase text-muted mb-1">
                      {item.label}
                    </p>
                    <p className="font-body text-text text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-6 mt-4">
              <a
                href="https://instagram.com/hennamansion"
                className="text-burgundy text-xs tracking-widest hover:text-text transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://facebook.com/hennamansion"
                className="text-burgundy text-xs tracking-widest hover:text-text transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
              <a
                href="https://wa.me/919876543210"
                className="text-burgundy text-xs tracking-widest hover:text-text transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Right: Form */}
          <div data-aos="fade-left">
            {submitted ? (
              <div className="bg-burgundy/5 border border-burgundy/20 p-10 text-center">
                <p className="font-display text-2xl text-burgundy">
                  Thank you, {form.name}!
                </p>
                <p className="text-muted text-sm mt-3">
                  We&apos;ve received your enquiry and will be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-6">
                  <label htmlFor="name" className={labelClass}>
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  {errors.name && (
                    <p className="text-red-600 text-xs mt-1">{errors.name}</p>
                  )}
                </div>

                <div className="mb-6">
                  <label htmlFor="phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  {errors.phone && (
                    <p className="text-red-600 text-xs mt-1">{errors.phone}</p>
                  )}
                </div>

                <div className="mb-6">
                  <label htmlFor="email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  {errors.email && (
                    <p className="text-red-600 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                <div className="mb-6">
                  <label htmlFor="service" className={labelClass}>
                    Service
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select a Service</option>
                    <option value="Bridal Mehendi">Bridal Mehendi</option>
                    <option value="Bridal Makeup">Bridal Makeup</option>
                    <option value="Hair Styling">Hair Styling</option>
                    <option value="Complete Bridal Package">Complete Bridal Package</option>
                    <option value="Organic Products Enquiry">Organic Products Enquiry</option>
                  </select>
                  {errors.service && (
                    <p className="text-red-600 text-xs mt-1">{errors.service}</p>
                  )}
                </div>

                <div className="mb-6">
                  <label htmlFor="date" className={labelClass}>
                    Event Date
                  </label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div className="mb-6">
                  <label htmlFor="message" className={labelClass}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  className="bg-burgundy hover:bg-burgundy/90 text-ivory w-full py-4 text-xs tracking-widest font-body transition-all"
                >
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-bg-alt">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeading label="FAQs" title="Common Questions" />
          <div className="mt-12">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-taupe/30">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex justify-between items-center py-5 text-text text-sm tracking-wide hover:text-burgundy transition-colors text-left"
                >
                  <span>{faq.q}</span>
                  <span className="text-gold text-lg ml-4 shrink-0">
                    {openFaq === i ? '×' : '+'}
                  </span>
                </button>
                {openFaq === i && (
                  <p className="text-muted text-sm pb-5 leading-relaxed">{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        headline="Book Your Bridal Experience"
        subtext="Secure your date today — limited availability."
      />
    </>
  )
}
