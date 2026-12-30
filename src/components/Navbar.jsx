import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-bg/85 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Principal">
        <a href="#inicio" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-md border border-line bg-card font-mono text-xs text-accent">MV</span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7 text-sm text-muted">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-fg">{l.label}</a>
              </li>
            ))}
          </ul>
          <a href={PROFILE.cv} download className="btn-primary py-2">
            <Download size={16} /> Descargar CV
          </a>
        </div>

        <button
          className="rounded-md p-2 text-muted hover:text-fg md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="container-x pb-5 md:hidden">
          <ul className="flex flex-col gap-1 text-muted">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded-md px-2 py-2.5 hover:bg-card hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={PROFILE.cv} download className="btn-primary mt-3 w-full">
            <Download size={16} /> Descargar CV
          </a>
        </div>
      )}
    </header>
  )
}
