import Link from 'next/link'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Products', href: '/products' },
  { label: 'Contact', href: '/contact' },
]

const services = [
  'Bridal Mehendi',
  'Bridal Makeup',
  'Hair Styling',
  'Organic Henna',
  'Pre-Bridal Packages',
]

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#111810' }}>
      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-10 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Col 1 — Brand */}
        <div className="flex flex-col gap-4">
          <Link
            href="/"
            className="font-display text-gold text-3xl font-light tracking-widest leading-none"
          >
            Henna Mansion
          </Link>
          <p className="font-body text-muted text-sm italic">
            Where Art Meets Tradition
          </p>
          <div className="flex items-center gap-5 mt-2">
            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-muted hover:text-gold transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-muted hover:text-gold transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            {/* WhatsApp */}
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-muted hover:text-gold transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.564 4.14 1.544 5.874L.057 23.428a.75.75 0 0 0 .921.921l5.554-1.487A11.946 11.946 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.93 0-3.737-.503-5.302-1.38l-.38-.22-3.937 1.054 1.054-3.937-.22-.38A9.965 9.965 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Col 2 — Quick Links */}
        <div>
          <h3
            className="font-body text-gold text-xs tracking-widest mb-5"
            style={{ fontVariant: 'small-caps' }}
          >
            Quick Links
          </h3>
          <ul className="flex flex-col gap-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-body text-muted text-sm hover:text-gold transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 — Services */}
        <div>
          <h3
            className="font-body text-gold text-xs tracking-widest mb-5"
            style={{ fontVariant: 'small-caps' }}
          >
            Services
          </h3>
          <ul className="flex flex-col gap-3">
            {services.map((s) => (
              <li key={s} className="font-body text-muted text-sm">
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4 — Contact */}
        <div>
          <h3
            className="font-body text-gold text-xs tracking-widest mb-5"
            style={{ fontVariant: 'small-caps' }}
          >
            Contact
          </h3>
          <ul className="flex flex-col gap-3">
            <li className="font-body text-muted text-sm">📍 Lucknow, UP</li>
            <li className="font-body text-muted text-sm">📞 +91 98765 43210</li>
            <li className="font-body text-muted text-sm">✉ info@hennamansion.com</li>
          </ul>
        </div>
      </div>

      <hr className="gold-rule" />

      {/* Bottom bar */}
      <div className="py-5 text-center">
        <p className="font-body text-muted text-xs tracking-wide">
          © 2024 Henna Mansion. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
