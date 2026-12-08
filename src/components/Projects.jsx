import { Github, ExternalLink } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { Tilt } from './Skills.jsx'
import { projects } from '../data'

function LinkBtn({ href, icon: Icon, label }) {
  return href ? <a href={href} target="_blank" rel="noreferrer" className="btn btn-ghost text-sm !py-2"><Icon size={16} />{label}</a>
    : <button disabled title="Add this link in src/data/index.js" className="btn btn-ghost text-sm !py-2 opacity-40 cursor-not-allowed"><Icon size={16} />{label}</button>
}

function Banner({ p }) {
  const style = { background: `radial-gradient(circle at 30% 30%, hsl(${p.hue} 90% 60% / .7), transparent 60%), linear-gradient(135deg,#0a0f24,hsl(${p.hue} 60% 20%))` }
  const title = <span className="absolute bottom-3 left-5 font-display font-extrabold text-3xl">{p.title}</span>
  return p.github
    ? <a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.title} code on GitHub`} className="block h-40 relative" style={style}>{title}</a>
    : <div className="h-40 relative" style={style}>{title}</div>
}

export default function Projects() {
  return (
    <Section id="projects" title="Featured Projects">
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * .08}><Tilt className="glass rounded-3xl overflow-hidden h-full flex flex-col hover:shadow-[0_0_50px_rgba(139,92,246,.3)]">
            <Banner p={p} />
            <div className="p-6 flex-1 flex flex-col gap-4">
              <p className="text-slate-300">{p.desc}</p>
              {p.features.length > 0 && <ul className="text-sm text-slate-400 list-disc pl-5">{p.features.map(f => <li key={f}>{f}</li>)}</ul>}
              {p.tech.length > 0 && <ul className="flex flex-wrap gap-2">{p.tech.map(t => <li key={t} className="px-2.5 py-1 rounded-full text-xs bg-volt/15 border border-volt/30">{t}</li>)}</ul>}
              <div className="mt-auto flex gap-3 pt-2"><LinkBtn href={p.github} icon={Github} label="GitHub" /><LinkBtn href={p.demo} icon={ExternalLink} label="Live Demo" /></div>
            </div>
          </Tilt></Reveal>))}
      </div>
    </Section>
  )
}