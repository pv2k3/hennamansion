'use client'
import { useState } from 'react'
import Image from 'next/image'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'

const images = [
  // Bridal Mehendi (5)
  { src: 'https://images.unsplash.com/photo-1525135850648-b42365991054?w=800&q=85', alt: 'Intricate bridal mehendi design', category: 'Bridal Mehendi' },
  { src: 'https://images.unsplash.com/photo-1730003873829-09b4b16444c1?w=800&q=85', alt: 'Henna art on hands', category: 'Bridal Mehendi' },
  { src: 'https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=800&q=85', alt: 'Elegant bridal jewelry', category: 'Bridal Mehendi' },
  { src: 'https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=800&q=85', alt: 'Nail art and beauty', category: 'Bridal Mehendi' },
  { src: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&q=85', alt: 'Bridal beauty preparation', category: 'Bridal Mehendi' },
  // Makeup (4)
  { src: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=85', alt: 'Bridal makeup look', category: 'Makeup' },
  { src: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=800&q=85', alt: 'Luxury eyeshadow palette', category: 'Makeup' },
  { src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=85', alt: 'Bridal portrait', category: 'Makeup' },
  { src: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=85', alt: 'Beautiful bride', category: 'Makeup' },
  // Hairstyle (4)
  { src: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=85', alt: 'Bridal beauty treatment', category: 'Hairstyle' },
  { src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=85', alt: 'Elegant beauty essentials', category: 'Hairstyle' },
  { src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=85', alt: 'Bridal portrait', category: 'Hairstyle' },
  { src: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=85', alt: 'Bridal portrait shoot', category: 'Hairstyle' },
  // Events (3)
  { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=85', alt: 'Wedding celebration', category: 'Events' },
  { src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=85', alt: 'Wedding floral arch', category: 'Events' },
  { src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=85', alt: 'Wedding decor', category: 'Events' },
]

const categories = ['All', 'Bridal Mehendi', 'Makeup', 'Hairstyle', 'Events']

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const filtered = activeCategory === 'All' ? images : images.filter(img => img.category === activeCategory)

  return (
    <>
      <PageHero title="Our Portfolio" subtitle="Every design tells a love story" image="https://images.unsplash.com/photo-1525135850648-b42365991054?w=1920&q=85" />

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
