import Link from 'next/link'

interface CTABannerProps {
  headline: string
  subtext?: string
  buttonText?: string
  buttonHref?: string
}

export default function CTABanner({
  headline,
  subtext,
  buttonText = 'Book Your Bridal Session',
  buttonHref = '/contact',
}: CTABannerProps) {
  return (
    <section
      data-aos="fade-in"
      className="w-full py-20 flex flex-col items-center text-center px-6"
      style={{ backgroundColor: '#111810' }}
    >
      <span className="text-gold text-2xl mb-6 select-none" aria-hidden="true">
        ❈
      </span>
      <h2 className="font-display font-light text-4xl text-ivory tracking-wide max-w-3xl">
        {headline}
      </h2>
      {subtext && (
        <p className="font-body text-muted mt-4 max-w-xl text-sm">
          {subtext}
        </p>
      )}
      <Link
        href={buttonHref}
        className="mt-8 font-body border border-gold text-gold px-10 py-4 tracking-widest text-xs transition-all hover:bg-gold hover:text-bg"
      >
        {buttonText}
      </Link>
    </section>
  )
}
