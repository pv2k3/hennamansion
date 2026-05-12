'use client'
import { useState } from 'react'
import Image from 'next/image'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'

const images = [
  { src: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&q=80', alt: 'Intricate bridal mehendi design', category: 'Bridal Mehendi' },
  { src: 'https://images.unsplash.com/photo-1583736902935-6b52b2b2359e?w=800&q=80', alt: 'Bridal mehendi close-up', category: 'Bridal Mehendi' },
  { src: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80', alt: 'Bridal makeup look', category: 'Makeup' },
  { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80', alt: 'Wedding ceremony', category: 'Events' },
  { src: 'https://images.unsplash.com/photo-1548142813-c348350df52b?w=800&q=80', alt: 'Bridal hair styling', category: 'Hairstyle' },
  { src: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&q=80', alt: 'Henna cone application', category: 'Bridal Mehendi' },
  { src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80', alt: 'Bridal portrait', category: 'Makeup' },
  { src: 'https://images.unsplash.com/photo-1614159102098-b79e17d5be94?w=800&q=80', alt: 'Indian bridal hair', category: 'Hairstyle' },
  { src: 'https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?w=800&q=80', alt: 'Henna pattern detail', category: 'Bridal Mehendi' },
  { src: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=800&q=80', alt: 'Bridal ceremony', category: 'Events' },
  { src: 'https://images.unsplash.com/photo-1583391733975-f8d68b87e0f4?w=800&q=80', alt: 'Mehendi patterns', category: 'Bridal Mehendi' },
  { src: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=800&q=80', alt: 'Bridal eye makeup', category: 'Makeup' },
  { src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80', alt: 'Wedding celebration', category: 'Events' },
  { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80', alt: 'Elegant hairstyle', category: 'Hairstyle' },
  { src: 'https://images.unsplash.com/photo-1583391734123-9f2b15d70e01?w=800&q=80', alt: 'Henna hand art', category: 'Bridal Mehendi' },
  { src: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&q=80', alt: 'Bridal beauty', category: 'Makeup' },
]

const categories = ['All', 'Bridal Mehendi', 'Makeup', 'Hairstyle', 'Events']

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const filtered = activeCategory === 'All' ? images : images.filter(img => img.category === activeCategory)

  return (
    <>
      <PageHero title="Our Portfolio" subtitle="Every design tells a love story" image="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1920&q=80" />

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
                    ? 'bg-burgundy text-ivory border-burgundy'
                    : 'border-taupe/40 text-muted hover:border-burgundy hover:text-burgundy'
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
                  <span className="text-ivory opacity-0 group-hover:opacity-100 transition-opacity text-xs tracking-widest">VIEW</span>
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
