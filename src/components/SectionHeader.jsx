export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <header className="mb-12 max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-muted leading-relaxed">{subtitle}</p>}
    </header>
  )
}
