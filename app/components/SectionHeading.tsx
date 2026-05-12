interface SectionHeadingProps {
  label: string
  title: string
  subtitle?: string
  center?: boolean
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  center = true,
}: SectionHeadingProps) {
  return (
    <div
      data-aos="fade-up"
      className={`flex flex-col gap-3 ${center ? 'items-center text-center' : 'items-start text-left'}`}
    >
      <span className="font-body text-gold text-xs tracking-[0.4em] uppercase">
        {label}
      </span>
      <span className="text-gold text-sm select-none" aria-hidden="true">
        ❈
      </span>
      <h2 className="font-display font-light tracking-wide text-3xl md:text-5xl text-ivory">
        {title}
      </h2>
      {subtitle && (
        <p className="font-body text-muted text-sm mt-3 max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  )
}
