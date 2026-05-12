'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Products', href: '/products' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <>
      <nav
        className="sticky top-0 z-50 h-16 flex items-center px-6 md:px-12"
        style={{ background: 'rgba(13,13,13,0.90)', backdropFilter: 'blur(12px)' }}
      >
        {/* Logo */}
        <div className="flex flex-col leading-none">
          <Link
            href="/"
            className="font-display text-gold text-xl font-light tracking-widest hover:opacity-80 transition-opacity"
          >
            Henna Mansion
          </Link>
          <span
            className="font-body text-green tracking-[0.3em]"
            style={{ fontSize: '10px' }}
          >
            BRIDAL STUDIO
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-0 ml-auto">
          {navLinks.map((link, idx) => (
            <div key={link.href} className="flex items-center">
              <Link
                href={link.href}
                className={`font-body text-xs tracking-widest px-4 py-1 transition-colors border-b-2 ${
                  isActive(link.href)
                    ? 'text-gold border-gold'
                    : 'text-muted border-transparent hover:text-gold'
                }`}
              >
                {link.label}
              </Link>
              {idx < navLinks.length - 1 && (
                <span className="text-gold opacity-50 select-none">·</span>
              )}
            </div>
          ))}

          <Link
            href="/contact"
            className="font-body ml-6 border border-gold text-gold px-5 py-2 text-xs tracking-widest transition-all hover:bg-green hover:border-green hover:text-ivory"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden ml-auto flex flex-col justify-center gap-[5px] w-8 h-8"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <span className="block h-px w-7 bg-gold" />
          <span className="block h-px w-5 bg-gold" />
          <span className="block h-px w-7 bg-gold" />
        </button>
      </nav>

      {/* Mobile full-screen overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          style={{ background: 'rgba(13,13,13,0.97)' }}
        >
          <button
            className="absolute top-5 right-6 text-gold text-3xl font-light leading-none"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            ×
          </button>

          <div className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`font-display text-3xl font-light tracking-widest transition-colors ${
                  isActive(link.href) ? 'text-gold' : 'text-ivory hover:text-gold'
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 font-body border border-gold text-gold px-8 py-3 text-xs tracking-widest hover:bg-green hover:border-green hover:text-ivory transition-all"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
