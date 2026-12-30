import { useState } from 'react'
import { ExternalLink, ImageIcon, Sparkles } from 'lucide-react'
import { PROJECTS } from '../data.js'
import SectionHeader from './SectionHeader.jsx'
import { GithubIcon } from './Icons.jsx'

function ProjectImage({ src, title }) {
  const [failed, setFailed] = useState(false)
  const showImage = src && !failed

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-line bg-surface">
      {showImage ? (
        <img src={src} alt={`Captura de ${title}`} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover object-top transition-[object-position] duration-[3000ms] ease-in-out group-hover:object-bottom" />
      ) : (
        <div className="absolute inset-0 flex flex-col">
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="ml-3 h-4 flex-1 max-w-[50%] rounded bg-card" />
          </div>
          <div className="flex flex-1 flex-col items-center justify-center gap-2 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08),transparent_70%)] text-muted/60">
            <ImageIcon size={28} strokeWidth={1.5} />
            <span className="font-mono text-xs">captura próximamente</span>
          </div>
        </div>
      )}
    </div>
  )
}

function ProjectCard({ project }) {
  const { title, role, summary, highlight, tech, links, image, featured } = project
  return (
    <article className={`card group p-5 transition-colors hover:border-accent/30 sm:p-7 lg:grid lg:grid-cols-2 lg:gap-10`}>
      <ProjectImage src={image} title={title} />
      <div className="mt-6 lg:mt-0">
        {featured && (
          <span className="badge mb-4 border-accent/30 bg-accent-soft text-accent">
            <Sparkles size={12} /> Destacado
          </span>
        )}
        <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h3>
        <p className="mt-2 font-mono text-xs text-accent/90">{role}</p>
        <p className="mt-4 leading-relaxed text-muted">{summary}</p>
        {highlight && (
          <div className="mt-5 rounded-lg border-l-2 border-accent bg-surface p-4">
            <p className="mb-1.5 text-sm font-medium text-fg">Qué resolví</p>
            <p className="text-sm leading-relaxed text-muted">{highlight}</p>
          </div>
        )}
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologías">
          {tech.map((t) => <li key={t} className="badge">{t}</li>)}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          {links.map((l, i) => (
            <a key={l.href + l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={i === 0 ? 'btn-primary' : 'btn-ghost'}>
              {l.type === 'github' ? <GithubIcon size={16} /> : <ExternalLink size={16} />}
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="proyectos" className="section border-t border-line/60">
      <div className="container-x">
        <SectionHeader eyebrow="// proyectos" title="Proyectos" subtitle="Casos reales: qué construí, qué problemas resolví y con qué tecnologías." />
        <div className="space-y-6">
          {PROJECTS.map((p) => <ProjectCard key={p.title} project={p} />)}
        </div>
      </div>
    </section>
  )
}
