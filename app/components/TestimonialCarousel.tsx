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
    <section className="bg-bg-alt py-24">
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
              <div className="flex flex-col items-center text-center px-4">
                {/* Star rating */}
                <div className="flex gap-1 text-gold text-lg mb-6" aria-label="5 stars">
                  {'★★★★★'.split('').map((star, j) => (
                    <span key={j}>{star}</span>
                  ))}
                </div>

                {/* Quote */}
                <p className="font-display italic text-ivory text-xl md:text-2xl leading-relaxed max-w-2xl">
                  <span className="text-gold not-italic mr-2 text-3xl leading-none align-top">❝</span>
                  {t.quote}
                </p>

                {/* Client name */}
                <p className="mt-8 text-gold tracking-widest text-sm font-body uppercase">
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
