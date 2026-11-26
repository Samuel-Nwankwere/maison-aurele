export default function SectionHeading({ eyebrow, title, children, align = 'left' }) {
  return (
    <div className={`flex flex-col gap-3 ${align === 'center' ? 'items-center text-center' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="font-display text-[34px] leading-[1.08] sm:text-5xl">{title}</h2>
      {children && <p className="max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base">{children}</p>}
    </div>
  )
}
