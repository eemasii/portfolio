import { ArrowUp } from 'lucide-react'
import { PROFILE } from '../data.js'
import { GithubIcon, LinkedinIcon } from './Icons.jsx'

export default function Footer() {
  const cls = 'grid h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-card hover:text-fg'
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-sm text-muted">© 2026 Máximo Velázquez · Hecho en Argentina</p>
        <div className="flex items-center gap-1">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={cls}><GithubIcon size={17} /></a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={cls}><LinkedinIcon size={17} /></a>
          <a href="#inicio" aria-label="Volver arriba" className={cls}><ArrowUp size={17} /></a>
        </div>
      </div>
    </footer>
  )
}
