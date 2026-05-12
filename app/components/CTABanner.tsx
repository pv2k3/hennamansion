import Link from 'next/link'
interface CTABannerProps { headline: string; subtext?: string; buttonText?: string; buttonHref?: string }

export default function CTABanner({ headline, subtext, buttonText = 'Book Your Bridal Session', buttonHref = '/contact' }: CTABannerProps) {
  return (
    <section data-aos="fade-in" className="py-20 text-center px-6" style={{backgroundColor:'#2A3D30'}}>
      <p className="font-body text-gold text-xs tracking-[0.4em] uppercase mb-4">Get in Touch</p>
      <h2 className="font-display font-light text-4xl md:text-5xl text-white tracking-wide max-w-2xl mx-auto mb-4">{headline}</h2>
      {subtext && <p className="font-body text-white/55 text-sm max-w-xl mx-auto mb-8">{subtext}</p>}
      <Link href={buttonHref} className="inline-block font-body border border-gold text-gold px-10 py-4 text-xs tracking-[0.3em] uppercase hover:bg-gold hover:text-white transition-all">
        {buttonText}
      </Link>
    </section>
  )
}
