import { ArrowRight, Download, Mail } from 'lucide-react'
import { PROFILE } from '../data.js'
import { GithubIcon, LinkedinIcon } from './Icons.jsx'

const quickLinks = [
  { href: PROFILE.github, label: 'GitHub', Icon: GithubIcon, external: true },
  { href: PROFILE.linkedin, label: 'LinkedIn', Icon: LinkedinIcon, external: true },
  { href: `mailto:${PROFILE.email}`, label: 'Email', Icon: Mail },
]

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(#232834_1px,transparent_1px),linear-gradient(90deg,#232834_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]"
      />
      <div className="container-x">
        <span className="badge">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Disponible para empleo trainee/junior y proyectos freelance
        </span>

        <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          Desarrollo web full-stack y <span className="text-accent">despliegue en producción</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Soy Máximo Velázquez, estudiante avanzado de Diseño y Desarrollo Web (Escuela Da Vinci) en Posadas, Misiones.
          Construyo sitios y aplicaciones web funcionales, desde el frontend hasta la puesta en marcha en servidor.
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#proyectos" className="btn-primary">Ver proyectos <ArrowRight size={16} /></a>
          <a href="#contacto" className="btn-ghost">Contactarme</a>
          <a href={PROFILE.cv} download className="btn-ghost"><Download size={16} /> Descargar CV</a>
        </div>

        <ul className="mt-10 flex items-center gap-2">
          {quickLinks.map(({ href, label, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                title={label}
                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                className="grid h-10 w-10 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-accent/50 hover:text-fg"
              >
                <Icon size={18} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
