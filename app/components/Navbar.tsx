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
  const [open, setOpen] = useState(false)
  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            {/* Circular crest/monogram */}
            <div className="w-10 h-10 rounded-full border-2 border-green flex items-center justify-center shrink-0">
              <span className="font-display text-green font-light text-lg leading-none">H</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-green text-lg font-light tracking-[0.15em]">Henna Mansion</span>
              <span className="font-body text-gold tracking-[0.35em]" style={{fontSize:'8px'}}>BRIDAL STUDIO</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-body text-xs tracking-[0.18em] uppercase transition-colors ${
                  isActive(link.href) ? 'text-green border-b border-green pb-0.5' : 'text-text-light hover:text-green'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="ml-2 font-body border border-gold text-gold px-5 py-2.5 text-xs tracking-widest hover:bg-gold hover:text-white transition-all">
              Book Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setOpen(true)} className="md:hidden flex flex-col gap-1.5 p-2" aria-label="Open menu">
            <span className="w-6 h-px bg-text block" />
            <span className="w-4 h-px bg-text block" />
            <span className="w-6 h-px bg-text block" />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center">
          <button onClick={() => setOpen(false)} className="absolute top-6 right-8 text-3xl text-green font-light" aria-label="Close">×</button>
          <div className="flex flex-col items-center gap-8">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)}
                className="font-display text-3xl text-green font-light tracking-widest hover:text-gold transition-colors">
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)}
              className="mt-2 border border-gold text-gold px-10 py-3 text-xs tracking-widest hover:bg-gold hover:text-white transition-all">
              Book Now
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
