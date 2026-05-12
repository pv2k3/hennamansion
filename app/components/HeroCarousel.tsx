'use client'

import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'

const slides = [
  'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1920&q=80',
  'https://images.unsplash.com/photo-1583736902935-6b52b2b2359e?w=1920&q=80',
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80',
]

export default function HeroCarousel() {
  return (
    <Swiper
      modules={[Autoplay, EffectFade, Pagination]}
      effect="fade"
      loop
      autoplay={{ delay: 4000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      className="w-full h-screen"
    >
      {slides.map((src, i) => (
        <SwiperSlide key={i}>
          <div
            className="relative w-full h-screen bg-center bg-cover"
            style={{ backgroundImage: `url('${src}')` }}
          >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Centered content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
              <p className="font-body text-gold tracking-[0.5em] text-xs uppercase mb-6">
                Luxury Bridal Studio
              </p>
              <h1 className="font-display font-light text-6xl md:text-8xl text-ivory tracking-wide mb-4">
                Henna Mansion
              </h1>
              <p className="text-muted tracking-[0.3em] text-sm mb-8">
                Where Art Meets Tradition
              </p>
              <Link
                href="/contact"
                className="font-body border border-gold text-gold px-10 py-4 tracking-[0.3em] text-xs hover:bg-gold hover:text-bg transition-all mt-8"
              >
                Book a Consultation
              </Link>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
