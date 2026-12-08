import * as Icons from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { Tilt } from './Skills.jsx'
import { services } from '../data'
export default function Services() {
  return (
    <Section id="services" title="Services">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(([name, ic], i) => { const Icon = Icons[ic]; return (
          <Reveal key={name} delay={i * .05}><Tilt className="glass rounded-3xl p-7 h-full group hover:border-cyan2/60">
            <div className="w-14 h-14 rounded-2xl grid place-items-center bg-gradient-to-br from-volt to-violet shadow-[0_10px_30px_rgba(79,124,255,.5)] group-hover:-translate-y-2 group-hover:rotate-6 transition mb-5"><Icon /></div>
            <h3 className="font-display text-xl">{name}</h3></Tilt></Reveal>) })}
      </div>
    </Section>
  )
}
