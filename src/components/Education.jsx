import { GraduationCap } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { education } from '../data'
export default function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="relative border-l-2 border-volt/40 ml-4 space-y-8">
        {education.map(e => (<li key={e.school} className="pl-8 relative">
          <span className="absolute -left-[13px] top-6 w-6 h-6 rounded-full bg-gradient-to-br from-volt to-cyan2 shadow-[0_0_20px_#22d3ee]" />
          <Reveal><div className="glass rounded-2xl p-6 max-w-xl"><GraduationCap className="text-cyan2 mb-2" /><h3 className="font-display text-2xl">{e.school}</h3><p className="text-violet-300 font-bold">{e.field}</p><p className="text-slate-400 mt-2">{e.note}</p></div></Reveal>
        </li>))}
      </ol>
    </Section>
  )
}
