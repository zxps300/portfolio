import { useState } from 'react'
import { AlertCircle, CheckCircle2, Info, Loader2, Mail, Phone, Send } from 'lucide-react'
import { contact, socials } from '../data/portfolio'
import Reveal from './ui/Reveal'
import { GithubIcon, LinkedinIcon, FacebookIcon } from './ui/BrandIcons'

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT
const empty = { name: '', email: '', subject: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a short subject.'
  if (v.message.trim().length < 10) e.message = 'Your message should be at least 10 characters.'
  return e
}

const links = [
  { id: 'email', label: contact.email, Icon: Mail, href: `mailto:${contact.email}` },
  ...socials.filter((s) => s.id !== 'email').map((s) => ({
    ...s,
    label: s.id === 'phone' ? contact.phone : s.label,
    Icon: { github: GithubIcon, linkedin: LinkedinIcon, facebook: FacebookIcon, phone: Phone }[s.id],
  })),
]

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // {type:'success'|'error'|'info', text}
  const [sending, setSending] = useState(false)

  const change = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const submit = async (e) => {
    e.preventDefault()
    setStatus(null)
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setStatus({ type: 'error', text: 'Please fix the highlighted fields and try again.' })
      document.querySelector('#contact-form [aria-invalid="true"]')?.focus()
      return
    }

    if (ENDPOINT) {
      setSending(true)
      try {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        if (!res.ok) throw new Error('bad response')
        setStatus({ type: 'success', text: 'Thank you! Your message has been sent. I’ll get back to you soon.' })
        setValues(empty)
      } catch {
        setStatus({ type: 'error', text: `Something went wrong and your message was not sent. Please try again or email ${contact.email} directly.` })
      } finally {
        setSending(false)
      }
      return
    }

    // No backend configured: hand off to the visitor's email client. Never claim it was sent.
    const body = `${values.message}\n\n— ${values.name} (${values.email})`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`
    setStatus({
      type: 'info',
      text: 'Your email app should now open with your message pre-filled. Your message has NOT been sent until you press Send there.',
    })
  }

  const field = (name, label, props = {}) => {
    const Tag = props.textarea ? 'textarea' : 'input'
    return (
      <div>
        <label htmlFor={`f-${name}`} className="mb-2 block text-sm font-medium">{label}</label>
        <Tag
          id={`f-${name}`}
          name={name}
          value={values[name]}
          onChange={change}
          aria-invalid={errors[name] ? 'true' : 'false'}
          aria-describedby={errors[name] ? `e-${name}` : undefined}
          className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-accent focus:bg-white/[0.05] ${errors[name] ? 'border-red-500/60' : 'border-line'}`}
          {...(props.textarea ? { rows: 5 } : { type: props.type || 'text' })}
          placeholder={props.placeholder}
          autoComplete={props.autoComplete}
        />
        {errors[name] && <p id={`e-${name}`} className="mt-1.5 text-xs text-red-400">{errors[name]}</p>}
      </div>
    )
  }

  const statusStyle = {
    success: ['border-emerald-500/30 bg-emerald-500/10 text-emerald-200', CheckCircle2],
    error: ['border-red-500/30 bg-red-500/10 text-red-200', AlertCircle],
    info: ['border-accent/30 bg-accent/10 text-blue-100', Info],
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-80 max-w-4xl rounded-full bg-accent/10 blur-[140px]" aria-hidden="true" />
      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="eyebrow mb-4">06 — Contact</p>
            <h2 id="contact-title" className="text-3xl font-semibold tracking-tight md:text-5xl">
              <span className="gradient-text">Let&apos;s Create Something Meaningful.</span>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              Whether it’s a job opportunity, a collaboration, or a project idea, I’d love to hear from you.
            </p>
            <ul className="mt-10 grid gap-3">
              {links.map(({ id, label, Icon, href }) => (
                <li key={id}>
                  <a
                    href={href}
                    {...(id !== 'email' && id !== 'phone' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group card flex items-center gap-4 p-4 hover:bg-surface"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-white/[0.04] text-muted transition-colors group-hover:text-accent">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="text-sm">
                      <span className="block text-xs capitalize text-muted">{id}</span>
                      {label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form id="contact-form" onSubmit={submit} noValidate className="card grid gap-5 p-6 md:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                {field('name', 'Name', { placeholder: 'Your name', autoComplete: 'name' })}
                {field('email', 'Email', { type: 'email', placeholder: 'you@example.com', autoComplete: 'email' })}
              </div>
              {field('subject', 'Subject', { placeholder: 'What is this about?' })}
              {field('message', 'Message', { textarea: true, placeholder: 'Tell me about your project or opportunity…' })}

              <button type="submit" disabled={sending} className="btn btn-primary w-full disabled:opacity-60">
                {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {sending ? 'Sending…' : ENDPOINT ? 'Send Message' : 'Compose Email'}
              </button>

              <div role="status" aria-live="polite">
                {status && (() => {
                  const [cls, SIcon] = statusStyle[status.type]
                  return (
                    <p className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${cls}`}>
                      <SIcon className="mt-0.5 h-4 w-4 shrink-0" /> {status.text}
                    </p>
                  )
                })()}
              </div>
              {!ENDPOINT && (
                <p className="text-xs text-zinc-500">
                  This form opens your email app to send the message — no data is stored on this site.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
