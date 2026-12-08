import { useState } from 'react'
import { Github, Linkedin, Mail, Send } from 'lucide-react'
import Section from './Section.jsx'
import { profile } from '../data'

const KEY = 'PASTE_YOUR_ACCESS_KEY_HERE'
const MY_EMAIL = 'tamirutakele1221@gmail.com'
const gmail = (to, subject = '', body = '') =>
  `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

export default function Contact() {
  const [state, setState] = useState({ s: 'idle', m: '' })
  const submit = async e => {
    e.preventDefault(); const f = e.currentTarget; const d = Object.fromEntries(new FormData(f))
    if (KEY === 'PASTE_YOUR_ACCESS_KEY_HERE') {
      window.open(gmail(MY_EMAIL, d.subject, `${d.message}\n\nFrom: ${d.name} (${d.email})`), '_blank', 'noopener'); return
    }
    setState({ s: 'sending', m: '' })
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: KEY, from_name: d.name, replyto: d.email, ...d })
      })
      const j = await r.json(); if (!j.success) throw new Error(j.message)
      f.reset(); setState({ s: 'ok', m: 'Message sent. Thank you, I will reply soon.' })
    } catch (err) { setState({ s: 'error', m: `Message not sent: ${err.message || 'network error'}. Please try again.` }) }
  }
  const field = 'w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 focus:border-cyan2 outline-none'
  const social = (href, Icon, label) => href ? <a key={label} href={href} target="_blank" rel="noreferrer" className="btn btn-ghost glass"><Icon size={18} />{label}</a>
    : <span key={label} title="Add in src/data/index.js" className="btn btn-ghost glass opacity-40"><Icon size={18} />{label}</span>
  return (
    <Section id="contact" title="Contact" intro="Have a project or an opportunity? Send a message.">
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8">
        <form onSubmit={submit} className="glass rounded-3xl p-6 md:p-8 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block text-sm">Full name<input required name="name" className={field} autoComplete="name" /></label>
            <label className="block text-sm">Email address<input required type="email" name="email" className={field} autoComplete="email" /></label>
          </div>
          <label className="block text-sm">Subject<input required name="subject" className={field} /></label>
          <label className="block text-sm">Message<textarea required name="message" rows="5" className={field} /></label>
          <button disabled={state.s === 'sending'} className="btn btn-primary disabled:opacity-60"><Send size={18} />{state.s === 'sending' ? 'Sending…' : 'Send Message'}</button>
          {state.m && <p role="status" className={state.s === 'ok' ? 'text-emerald-300' : 'text-amber-300'}>{state.m}</p>}
        </form>
        <div className="flex flex-col gap-3 items-start">{[social(profile.github, Github, 'GitHub'), social(profile.linkedin, Linkedin, 'LinkedIn'), social(gmail(MY_EMAIL), Mail, 'Email')]}</div>
      </div>
    </Section>
  )
}