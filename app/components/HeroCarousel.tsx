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
    <>
      <style>{`
        .swiper-pagination-bullet {
          background: #B8860B !important;
          opacity: 0.5;
        }
        .swiper-pagination-bullet-active {
          background: #B8860B !important;
          opacity: 1;
        }
      `}</style>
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
              {/* Overlay */}
              <div className="absolute inset-0 bg-bg-dark/45" />

              {/* Centered content */}
              <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
                <p className="text-champagne/80 text-xs tracking-[0.6em] uppercase font-body mb-6">
                  Luxury Bridal Studio
                </p>

                <div className="w-24 h-px bg-gold/50 mx-auto mb-6" />

                <h1 className="font-display font-light text-7xl md:text-9xl text-ivory tracking-[0.12em]">
                  Henna Mansion
                </h1>

                <div className="w-24 h-px bg-gold/50 mx-auto mt-6" />

                <p className="text-champagne/60 tracking-[0.3em] text-sm mt-4 font-body">
                  Where Art Meets Tradition
                </p>

                <Link
                  href="/contact"
                  className="mt-10 inline-block border border-champagne/70 text-champagne px-12 py-5 text-xs tracking-[0.4em] uppercase hover:bg-champagne hover:text-text transition-all duration-500"
                >
                  Book a Consultation
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  )
}
