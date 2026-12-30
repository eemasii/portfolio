import { Briefcase, GraduationCap, Rocket } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'

const VALUE = [
  {
    Icon: Briefcase,
    title: 'Para equipos / empleo',
    text: 'Perfil trainee/junior con base en desarrollo web, experiencia llevando un sistema real a producción y rápida adaptación con flujo de trabajo asistido por IA.',
  },
  {
    Icon: Rocket,
    title: 'Para clientes freelance',
    text: 'Creación de páginas web modernas, landing pages, tiendas y configuración completa de dominios, hosting/VPS y despliegue.',
  },
]

export default function Education() {
  return (
    <section id="formacion" className="section border-t border-line/60">
      <div className="container-x">
        <SectionHeader eyebrow="// formación" title="Formación y perfil" />
        <div className="grid gap-5 lg:grid-cols-5">
          <div className="card p-6 sm:p-8 lg:col-span-3">
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                <GraduationCap size={22} />
              </div>
              <div>
                <p className="font-mono text-xs text-muted">2021 – Actualidad</p>
                <h3 className="mt-1 text-xl font-semibold">Diseño y Desarrollo Web</h3>
                <p className="mt-1 text-muted">Escuela Da Vinci</p>
                <span className="badge mt-4 border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                  En instancia final · solo resta la tesis
                </span>
              </div>
            </div>
          </div>
          <div className="grid gap-5 lg:col-span-2">
            {VALUE.map(({ Icon, title, text }) => (
              <div key={title} className="card p-5">
                <div className="flex items-center gap-2.5">
                  <Icon size={18} className="text-accent" />
                  <h3 className="font-semibold">{title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
