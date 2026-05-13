# Henna Mansion — Website Design Spec
**Date:** 2026-05-12  
**Client:** Maimuna Mavi, Founder — Henna Mansion  
**Purpose:** Premium demo website to convert a sales prospect into a paying client

---

## Context

DigiAxon is building a free demo website for Maimuna Mavi (Henna Mansion) to demonstrate value and close a sales deal. The site must look so premium that Maimuna immediately sees it as a serious upgrade to her current social media presence. It should showcase bridal mehendi, organic henna products, makeup & hair styling — and make her brand look like the luxury it is.

---

## Brand

| | |
|---|---|
| **Brand name** | Henna Mansion |
| **Founder** | Maimuna Mavi |
| **Services** | Bridal Mehendi · Organic Henna · Makeup · Hair Styling |
| **Tagline** | Where Art Meets Tradition |

---

## Design Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Color palette | Forest Green & Gold | Deep forest green (#4A7C59), antique gold (#C9A84C), charcoal (#1A1A18), ivory (#F2EDD7) |
| Hero style | Scrolling image carousel | Auto-sliding bridal portfolio images with text overlay — cinematic and portfolio-forward |
| Typography | Light thin serif | Thin-weight serif headings (Cormorant Garamond), wide letter-spacing — Vogue India energy |
| Pages | 6 pages | Home, About, Services, Gallery, Organic Products, Contact & Booking |
| Animations | AOS (Animate on Scroll) | Fade, slide, zoom effects throughout — heavy use for premium feel |

---

## Color System

```
--color-bg:          #0d0d0d        (near-black base)
--color-bg-alt:      #111810        (dark green-tinted sections)
--color-green:       #4A7C59        (primary brand green)
--color-green-dark:  #2a4a33        (deep green accents)
--color-gold:        #C9A84C        (primary gold)
--color-gold-light:  #E8C97A        (hover gold)
--color-ivory:       #F2EDD7        (light text / backgrounds)
--color-text:        #D4CCB8        (body text)
--color-muted:       #888880        (secondary text)
```

---

## Typography

- **Display / Headings:** Cormorant Garamond (Google Fonts) — weight 300, wide letter-spacing (3–8px)
- **Subheadings / Labels:** Cormorant Garamond — weight 400, all-caps, letter-spacing 5–6px
- **Body:** Jost (Google Fonts) — weight 300–400, clean and modern
- **Accents / Quotes:** Cormorant Garamond italic

---

## Pages

### 1. Home (`/`)
- **Hero:** Full-viewport auto-sliding carousel (3–4 bridal images from Unsplash), dark overlay, centered brand name in thin serif, tagline, CTA button "Book Your Bridal Session"
- **About snippet:** 2-column — left text intro about Maimuna, right image. AOS fade-right/fade-left.
- **Services grid:** 3 cards — Bridal Mehendi, Makeup, Hair Styling. Each with icon, title, short desc. AOS zoom-in.
- **Gallery teaser:** Masonry grid of 6 images. AOS fade-up staggered.
- **Testimonials:** Single large quote carousel with star rating. Dark green background section.
- **CTA banner:** Full-width dark section — "Ready to Begin Your Bridal Journey?" + booking button.
- **Footer:** Logo, nav links, social icons, contact info, copyright.

### 2. About (`/about`)
- **Hero:** Half-height hero with page title overlay
- **Story section:** Full-width image left, long text right — Maimuna's background, passion, philosophy
- **Stats row:** 3 numbers (e.g., "500+ Brides", "10+ Years", "100% Organic") with gold accent. AOS count-up effect.
- **Values:** 3 cards — Heritage, Luxury, Care. AOS stagger.
- **CTA:** Book a consultation

### 3. Services (`/services`)
- **3 service sections** (Bridal Mehendi, Makeup & Hair, Organic Henna) — each full-width alternating layout (image + text). AOS slide-in.
- **Packages:** Tiered pricing cards (Silver / Gold / Platinum) with feature lists. AOS zoom-in.
- **Process timeline:** 4-step booking process with vertical timeline. AOS fade-up stagger.

### 4. Gallery (`/gallery`)
- **Filter tabs:** All / Bridal Mehendi / Makeup / Hairstyle / Events
- **Masonry lightbox grid:** 12–16 images, Unsplash bridal photography. AOS fade-in stagger.
- **Lightbox:** Click-to-enlarge with prev/next navigation.

### 5. Organic Products (`/products`)
- **Hero intro:** Short brand story about organic ingredients
- **Product grid:** 6 product cards — Organic Henna Cone, Bridal Mehendi Kit, etc. Each with image, name, short desc, "Enquire" button. AOS zoom-in stagger.
- **Why Organic section:** 3 feature blocks with icons. AOS fade-up.
- **Ingredients section:** Illustrated list of key organic ingredients used.

### 6. Contact & Booking (`/contact`)
- **Split layout:** Left — contact info (address, phone, email, social), Right — booking enquiry form
- **Form fields:** Name, Phone, Email, Service (dropdown), Event Date (date picker), Message, Submit
- **Map embed:** Google Maps placeholder
- **FAQ accordion:** 5 common questions. AOS fade-up.

---

## Navigation

- Sticky top navbar: Logo left, nav links right, "Book Now" CTA button
- Mobile: Hamburger menu with full-screen overlay
- Active page indicator: gold underline

---

## AOS Animation Strategy

Use AOS (Animate on Scroll) library throughout:
- Section headings: `data-aos="fade-up"`
- Cards (staggered): `data-aos="zoom-in"` with `data-aos-delay="100/200/300"`
- Images: `data-aos="fade-right"` or `"fade-left"` alternating
- Text blocks: `data-aos="fade-up" data-aos-duration="800"`
- Stats/numbers: `data-aos="zoom-in"`
- Full-width banners: `data-aos="fade-in"`

Initialize with: `AOS.init({ duration: 900, once: true, easing: 'ease-out-cubic' })`

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) — already scaffolded
- **Styling:** Tailwind CSS 4 — already installed
- **Fonts:** Google Fonts — Cormorant Garamond + Jost (via `next/font/google`)
- **Animations:** AOS library (`npm install aos`)
- **Carousel:** Swiper.js (`npm install swiper`) for hero + testimonials
- **Lightbox:** Yet Another React Lightbox (`npm install yet-another-react-lightbox`)
- **Images:** Unsplash bridal/henna placeholder images (real URLs)
- **Icons:** Lucide React (already available via ecosystem)

---

## Shared Components

| Component | Used on |
|---|---|
| `Navbar` | All pages |
| `Footer` | All pages |
| `HeroCarousel` | Home |
| `SectionHeading` | All pages |
| `ServiceCard` | Home, Services |
| `GalleryGrid` | Home (teaser), Gallery |
| `TestimonialCarousel` | Home |
| `PageHero` | About, Services, Gallery, Products, Contact |
| `CTABanner` | Home, About, Services |
| `BookingForm` | Contact |

---

## Indian Heritage Design Details

- Thin gold horizontal rules (`border-t border-gold/30`) between sections
- Ornamental dividers using CSS: `❈` or SVG mandalas between section titles and subtitles
- Subtle henna pattern SVG as background texture on dark sections (low opacity)
- Gold dot separators between nav items on desktop
- Section labels in all-caps with 6px letter-spacing and gold color before main headings

---

## Verification

1. `npm run dev` — site loads at localhost:3000
2. All 6 pages render without errors
3. Navbar links navigate correctly
4. Hero carousel auto-slides with smooth transition
5. AOS animations trigger on scroll on all pages
6. Gallery lightbox opens/closes correctly
7. Booking form validates required fields
8. Mobile responsive (test at 375px, 768px, 1280px)
9. No TypeScript errors (`npm run build`)
