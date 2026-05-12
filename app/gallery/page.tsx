'use client'
import { useState } from 'react'
import Image from 'next/image'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'

const images = [
  // Bridal Mehendi (5)
  { src: 'https://images.unsplash.com/photo-1609902726285-00668009f004?w=800&q=85', alt: 'Intricate bridal mehendi design', category: 'Bridal Mehendi' },
  { src: 'https://images.unsplash.com/photo-1623934199716-dc28818a6ec7?w=800&q=85', alt: 'Henna art on hands', category: 'Bridal Mehendi' },
  { src: 'https://images.unsplash.com/photo-1516478379578-ea8bea43365f?w=800&q=85', alt: 'Elegant mehendi patterns', category: 'Bridal Mehendi' },
  { src: 'https://images.unsplash.com/photo-1455165814004-1126a7199f9b?w=800&q=85', alt: 'Traditional mehendi art', category: 'Bridal Mehendi' },
  { src: 'https://images.unsplash.com/photo-1512341689857-198e7e2f3ca8?w=800&q=85', alt: 'Vibrant henna design', category: 'Bridal Mehendi' },
  // Makeup (4)
  { src: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=85', alt: 'Bridal makeup look', category: 'Makeup' },
  { src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=85', alt: 'Luxury bridal makeup', category: 'Makeup' },
  { src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=85', alt: 'Bridal portrait', category: 'Makeup' },
  { src: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=85', alt: 'Beautiful bride', category: 'Makeup' },
  // Hairstyle (4)
  { src: 'https://images.unsplash.com/photo-1548142813-c348350df52b?w=800&q=85', alt: 'Bridal hairstyle', category: 'Hairstyle' },
  { src: 'https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?w=800&q=85', alt: 'Elegant hair styling', category: 'Hairstyle' },
  { src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=85', alt: 'Bridal hair art', category: 'Hairstyle' },
  { src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=85', alt: 'Wedding hairstyle', category: 'Hairstyle' },
  // Events (3)
  { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=85', alt: 'Wedding celebration', category: 'Events' },
  { src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=85', alt: 'Bridal ceremony', category: 'Events' },
  { src: 'https://images.unsplash.com/photo-1583508915901-b5f84c1dcde1?w=800&q=85', alt: 'Bridal portrait shoot', category: 'Events' },
]

const categories = ['All', 'Bridal Mehendi', 'Makeup', 'Hairstyle', 'Events']

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const filtered = activeCategory === 'All' ? images : images.filter(img => img.category === activeCategory)

  return (
    <>
      <PageHero title="Our Portfolio" subtitle="Every design tells a love story" image="https://images.unsplash.com/photo-1609902726285-00668009f004?w=1920&q=85" />

      <section className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Gallery"
            title="Artistry in Every Frame"
            subtitle="Browse our portfolio of bridal mehendi, makeup, hairstyles, and celebrations"
            center
          />

          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-3 mt-12 mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 text-xs tracking-[0.3em] uppercase border transition-all ${
                  activeCategory === cat
                    ? 'bg-green text-white border-green'
                    : 'border-border text-muted hover:border-green hover:text-green'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry-style grid */}
          <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
            {filtered.map((img, i) => (
              <div
                key={img.src}
                className="break-inside-avoid cursor-pointer overflow-hidden group relative"
                data-aos="fade-in"
                data-aos-delay={String((i % 8) * 50)}
                onClick={() => setLightboxIndex(i)}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={400}
                  height={500}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-text/0 group-hover:bg-text/20 transition-all flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-xs tracking-widest">VIEW</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={filtered.map(img => ({ src: img.src, alt: img.alt }))}
      />
    </>
  )
}
