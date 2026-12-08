import { useRef } from 'react'
import { Code2, Server, Database, Smartphone, GitBranch, PenTool } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { skills } from '../data'
const icons = { Frontend: Code2, Backend: Server, Database, 'Mobile Development': Smartphone, Tools: GitBranch, Design: PenTool }
function Tilt({ children, className = '' }) {
  const r = useRef()
  const move = e => { const b = r.current.getBoundingClientRect(); const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; r.current.style.transform = `perspective(800px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)` }
  return <div ref={r} onMouseMove={move} onMouseLeave={() => (r.current.style.transform = '')} className={`transition-transform duration-150 ${className}`}>{children}</div>
}
export { Tilt }
export default function Skills() {
  return (
    <Section id="skills" title="Technical Skills" intro="The tools and languages I work with.">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(skills).map(([cat, list], i) => { const Icon = icons[cat]; return (
          <Reveal key={cat} delay={i * .06}><Tilt className="glass rounded-3xl p-6 h-full hover:shadow-[0_0_40px_rgba(79,124,255,.3)] hover:border-volt/60">
            <div className="flex items-center gap-3 mb-4"><span className="p-2 rounded-xl bg-volt/20 text-cyan2"><Icon size={22} /></span><h3 className="font-display text-xl">{cat}</h3></div>
            <ul className="flex flex-wrap gap-2">{list.map(s => <li key={s} className="px-3 py-1.5 rounded-full text-sm bg-white/5 border border-white/10 hover:border-cyan2 hover:text-cyan2 transition">{s}</li>)}</ul>
          </Tilt></Reveal>) })}
      </div>
    </Section>
  )
}
