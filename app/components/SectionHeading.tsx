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
      <span className="font-body text-gold text-xs tracking-[0.5em] uppercase mb-3">
        {label}
      </span>
      <span className="text-gold text-xs select-none mx-3" aria-hidden="true">
        ❈
      </span>
      <h2 className="font-display font-light tracking-wide text-4xl md:text-6xl text-text">
        {title}
      </h2>
      {subtitle && (
        <p className="font-body text-muted text-sm mt-4 max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
