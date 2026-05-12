interface SectionHeadingProps {
  label: string
  title: string
  subtitle?: string
  center?: boolean
}

export default function SectionHeading({ label, title, subtitle, center = true }: SectionHeadingProps) {
  return (
    <div data-aos="fade-up" className={center ? 'text-center' : 'text-left'}>
      <p className="font-body text-gold text-xs tracking-[0.4em] uppercase mb-3">{label}</p>
      <hr className="gold-rule mb-5" style={{maxWidth: center ? '80px' : '60px', margin: center ? '0 auto 1.25rem' : '0 0 1.25rem'}} />
      <h2 className="font-display font-light text-4xl md:text-5xl text-green tracking-wide">{title}</h2>
      {subtitle && (
        <p className="font-body text-muted text-sm mt-4 leading-relaxed max-w-2xl" style={{margin: center ? '1rem auto 0' : '1rem 0 0'}}>{subtitle}</p>
      )}
    </div>
  )
}
