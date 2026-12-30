import { Code2, Database, Server, Wrench } from 'lucide-react'
import { SKILLS } from '../data.js'
import SectionHeader from './SectionHeader.jsx'

const ICONS = { code: Code2, database: Database, server: Server, wrench: Wrench }

export default function Skills() {
  return (
    <section id="habilidades" className="section border-t border-line/60 bg-surface/40">
      <div className="container-x">
        <SectionHeader eyebrow="// stack" title="Stack y herramientas" subtitle="Tecnologías con las que trabajo, del código al servidor." />
        <div className="grid gap-5 md:grid-cols-2">
          {SKILLS.map(({ title, icon, items }) => {
            const Icon = ICONS[icon]
            return (
              <div key={title} className="card p-6 transition-colors hover:border-accent/30">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent-soft text-accent">
                  <Icon size={20} />
                </div>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {items.map((it) => <li key={it} className="badge">{it}</li>)}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
