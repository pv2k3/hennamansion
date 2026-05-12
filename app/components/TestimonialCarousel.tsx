'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import SectionHeading from './SectionHeading'

const testimonials = [
  {
    quote:
      "Our wedding was a dream come true. Maimuna's artistry transformed me into the bride I always envisioned. Every guest was mesmerised by the intricate mehendi.",
    name: 'Priya Sharma',
    location: 'Delhi',
  },
  {
    quote:
      'The bridal package was worth every penny. The makeup lasted all day and the hairstyle was exactly what I wanted. Henna Mansion is truly in a class of its own.',
    name: 'Nadia Khan',
    location: 'Lucknow',
  },
  {
    quote:
      'I had been following Henna Mansion on Instagram for years. When I finally booked, it exceeded all my expectations. A truly magical experience.',
    name: 'Aisha Mirza',
    location: 'Mumbai',
  },
]

export default function TestimonialCarousel() {
  return (
    <section className="py-32 bg-champagne">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading label="What Brides Say" title="Stories of Joy" />

        <Swiper
          modules={[Autoplay]}
          loop
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          className="mt-16"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="max-w-3xl mx-auto text-center px-8">
                {/* Star rating */}
                <div className="flex gap-1 text-gold text-lg mb-6 justify-center" aria-label="5 stars">
                  {'★★★★★'.split('').map((star, j) => (
                    <span key={j}>{star}</span>
                  ))}
                </div>

                {/* Quote */}
                <p className="font-display text-2xl md:text-3xl text-text font-light italic leading-relaxed tracking-wide">
                  <span className="text-gold text-5xl font-display leading-none not-italic mr-2 align-top">❝</span>
                  {t.quote}
                </p>

                {/* Divider */}
                <div className="w-16 h-px bg-gold/40 mx-auto mt-8 mb-4" />

                {/* Client name */}
                <p className="text-burgundy tracking-widest text-sm uppercase font-body mt-6">
                  {t.name}
                  <span className="text-muted normal-case tracking-normal ml-2">— {t.location}</span>
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
