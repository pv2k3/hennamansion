'use client'
import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'

const slides = [
  { src: 'https://images.unsplash.com/photo-1525135850648-b42365991054?w=1920&q=85', alt: 'Intricate henna design on bride hands' },
  { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=85', alt: 'Indian wedding celebration' },
  { src: 'https://images.unsplash.com/photo-1730003873829-09b4b16444c1?w=1920&q=85', alt: 'Bridal mehendi hands' },
]

export default function HeroCarousel() {
  return (
    <>
      <style>{`
        .swiper-pagination-bullet { background: #C49A3C !important; opacity: 0.45; width: 8px; height: 8px; }
        .swiper-pagination-bullet-active { opacity: 1 !important; background: #C49A3C !important; }
        .swiper-pagination { bottom: 28px !important; }
      `}</style>
      <Swiper modules={[Autoplay, EffectFade, Pagination]} effect="fade" loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }} className="w-full h-screen">
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative w-full h-screen bg-center bg-cover" style={{backgroundImage:`url('${slide.src}')`}}>
              <div className="absolute inset-0" style={{background:'linear-gradient(to bottom, rgba(28,43,34,0.55) 0%, rgba(28,43,34,0.35) 50%, rgba(28,43,34,0.65) 100%)'}} />
              <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
                <p className="font-body text-gold text-xs tracking-[0.6em] uppercase mb-8">Luxury Bridal Studio</p>
                <div className="w-20 h-px mx-auto mb-6" style={{background:'rgba(196,154,60,0.6)'}} />
                <h1 className="font-display font-light text-6xl md:text-8xl text-white tracking-widest leading-tight">
                  Henna<br />Mansion
                </h1>
                <div className="w-20 h-px mx-auto mt-6 mb-8" style={{background:'rgba(196,154,60,0.6)'}} />
                <p className="font-body text-white/60 text-sm tracking-[0.3em] mb-10">Where Art Meets Tradition</p>
                <Link href="/contact" className="font-body border border-gold/80 text-white px-12 py-4 text-xs tracking-[0.35em] uppercase hover:bg-gold/80 transition-all duration-400">
                  Explore Our Services
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  )
}
