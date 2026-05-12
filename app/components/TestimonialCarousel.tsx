'use client'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import SectionHeading from './SectionHeading'

const testimonials = [
  { quote: "Our wedding was a dream come true. Maimuna's artistry transformed me into the bride I always envisioned. Every guest was mesmerised by the intricate mehendi. The attention to detail, the impeccable service, and the stunning designs made our special day truly unforgettable.", name: 'Priya & Rajesh Sharma', location: 'Delhi' },
  { quote: "The bridal package was worth every penny. The makeup lasted all day and the hairstyle was exactly what I wanted. The staff went above and beyond to ensure everything was perfect. Henna Mansion is truly in a class of its own.", name: 'Nadia & Aryan Khan', location: 'Lucknow' },
  { quote: "I had been following Henna Mansion on Instagram for years. When I finally booked, it exceeded all my expectations. From the first consultation to the wedding day, every moment was magical. A truly unforgettable experience.", name: 'Aisha & Rohan Mirza', location: 'Mumbai' },
]

export default function TestimonialCarousel() {
  return (
    <section className="py-24 bg-bg">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading label="What Our Guests Say" title="Hear From Those Who Celebrated With Us" />
        <div className="mt-12 relative">
          <style>{`
            .testimonial-swiper .swiper-button-prev,
            .testimonial-swiper .swiper-button-next {
              color: #A8843A; width: 40px; height: 40px;
            }
            .testimonial-swiper .swiper-button-prev::after,
            .testimonial-swiper .swiper-button-next::after { font-size: 16px; }
          `}</style>
          <Swiper modules={[Autoplay, Navigation]} loop
            autoplay={{ delay: 6000, disableOnInteraction: false }}
            navigation className="testimonial-swiper px-12">
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <div className="bg-white border border-border p-10 md:p-14 text-center mx-auto max-w-3xl shadow-sm">
                  <div className="flex justify-center gap-1 mb-6">
                    {'★★★★★'.split('').map((s,j) => <span key={j} className="text-gold text-xl">{s}</span>)}
                  </div>
                  <p className="font-display text-xl md:text-2xl text-text-light font-light italic leading-relaxed mb-8">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="w-12 h-px bg-gold/40 mx-auto mb-5" />
                  <p className="font-body text-green font-normal text-sm tracking-wide">{t.name}</p>
                  <p className="font-body text-muted text-xs mt-1">{t.location}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
