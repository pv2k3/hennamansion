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
      className="w-full py-20 flex flex-col items-center text-center px-6 bg-burgundy"
    >
      <span className="text-champagne/50 text-2xl mb-6 select-none" aria-hidden="true">
        ❈
      </span>
      <h2 className="font-display font-light text-5xl text-ivory tracking-wide max-w-3xl">
        {headline}
      </h2>
      {subtext && (
        <p className="font-body text-champagne/70 text-sm tracking-wide mt-4 max-w-xl">
          {subtext}
        </p>
      )}
      <Link
        href={buttonHref}
        className="mt-8 font-body border border-champagne text-champagne px-10 py-4 text-xs tracking-[0.3em] transition-all hover:bg-champagne hover:text-burgundy inline-block"
      >
        {buttonText}
      </Link>
    </section>
  )
}
