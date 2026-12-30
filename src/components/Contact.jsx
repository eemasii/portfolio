import { useState } from 'react'
import { Check, CheckCircle2, Copy, Mail, Send } from 'lucide-react'
import { FORMSPREE_ENDPOINT, PROFILE, WHATSAPP_NUMBER } from '../data.js'
import SectionHeader from './SectionHeader.jsx'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './Icons.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate({ name, email, message }) {
  const e = {}
  if (name.trim().length < 2) e.name = 'Ingresá tu nombre.'
  if (!EMAIL_RE.test(email.trim())) e.email = 'Ingresá un email válido.'
  if (message.trim().length < 10) e.message = 'El mensaje debe tener al menos 10 caracteres.'
  return e
}

function ChannelLink({ href, Icon, label, value }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="card flex items-center gap-4 p-4 transition-colors hover:border-accent/40"
    >
      <span className="grid h-10 w-10 place-items-center rounded-lg bg-surface text-muted"><Icon size={18} /></span>
      <span className="min-w-0">
        <span className="block text-sm font-medium">{label}</span>
        <span className="block truncate font-mono text-xs text-muted">{value}</span>
      </span>
    </a>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard no disponible */ }
  }

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors((er) => ({ ...er, [e.target.name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) return

    if (!FORMSPREE_ENDPOINT) {
      // Fallback: abre el cliente de correo
      const subject = encodeURIComponent(`Contacto desde portfolio — ${form.name}`)
      const body = encodeURIComponent(`${form.message}\n\n${form.name} · ${form.email}`)
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error()
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className="section border-t border-line/60 bg-surface/40">
      <div className="container-x">
        <SectionHeader
          eyebrow="// contacto"
          title="¿Tenés una oportunidad o un proyecto?"
          subtitle="Escribime por el formulario o elegí el canal que te quede más cómodo."
        />
        <div className="grid gap-8 lg:grid-cols-5">
          <div className="space-y-3 lg:col-span-2">
            <div className="card flex items-center gap-4 p-4">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent-soft text-accent"><Mail size={18} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">Email</span>
                <span className="block truncate font-mono text-xs text-muted">{PROFILE.email}</span>
              </span>
              <button onClick={copyEmail} className="rounded-md p-2 text-muted transition-colors hover:bg-surface hover:text-fg" aria-label="Copiar email" title="Copiar email">
                {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
              </button>
              <a href={`mailto:${PROFILE.email}`} className="rounded-md p-2 text-muted transition-colors hover:bg-surface hover:text-fg" aria-label="Enviar email" title="Enviar email">
                <Send size={16} />
              </a>
            </div>
            <ChannelLink href={PROFILE.linkedin} Icon={LinkedinIcon} label="LinkedIn" value="in/maximovq" />
            <ChannelLink href={PROFILE.github} Icon={GithubIcon} label="GitHub" value="github.com/eemasii" />
            <ChannelLink href={`https://wa.me/${WHATSAPP_NUMBER}`} Icon={WhatsappIcon} label="WhatsApp" value="Enviar mensaje" />
          </div>

          <div className="card p-6 sm:p-8 lg:col-span-3">
            {status === 'sent' ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 size={40} className="text-emerald-400" />
                <h3 className="mt-4 text-lg font-semibold">¡Gracias por escribir!</h3>
                <p className="mt-2 text-sm text-muted">
                  {FORMSPREE_ENDPOINT ? 'Recibí tu mensaje, te respondo a la brevedad.' : 'Se abrió tu cliente de correo para completar el envío.'}
                </p>
                <button onClick={() => setStatus('idle')} className="btn-ghost mt-6">Enviar otro mensaje</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                {[
                  { name: 'name', label: 'Nombre', type: 'text', placeholder: 'Tu nombre', autoComplete: 'name' },
                  { name: 'email', label: 'Email', type: 'email', placeholder: 'tu@email.com', autoComplete: 'email' },
                ].map((f) => (
                  <div key={f.name}>
                    <label htmlFor={f.name} className="mb-1.5 block text-sm font-medium">{f.label}</label>
                    <input id={f.name} {...f} value={form[f.name]} onChange={onChange} aria-invalid={!!errors[f.name]} className={`input ${errors[f.name] ? 'border-red-500/70' : ''}`} />
                    {errors[f.name] && <p className="mt-1.5 text-xs text-red-400">{errors[f.name]}</p>}
                  </div>
                ))}
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Mensaje</label>
                  <textarea id="message" name="message" rows={5} placeholder="Contame sobre la oportunidad o el proyecto…" value={form.message} onChange={onChange} aria-invalid={!!errors.message} className={`input resize-y ${errors.message ? 'border-red-500/70' : ''}`} />
                  {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
                </div>
                {status === 'error' && <p className="text-sm text-red-400">No se pudo enviar el mensaje. Probá de nuevo o escribime por email.</p>}
                <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
                  <Send size={16} /> {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
