import { Suspense, lazy } from 'react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { ProfileImage } from './Hero.jsx'
import Scene from './3d/Scene.jsx'
import { interests } from '../data'
const TechnologySphere = lazy(() => import('./3d/TechnologySphere.jsx'))
export default function About() {
  return (
    <Section id="about" title="About Me">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <Reveal><div className="grid grid-cols-2 gap-4 max-w-md mx-auto w-full">
          <ProfileImage className="col-span-2" />
          <div className="glass rounded-2xl h-40 overflow-hidden col-span-2" aria-hidden="true"><Scene camera={[0, 0, 3.5]} sparkles={20}><Suspense fallback={null}><TechnologySphere /></Suspense></Scene></div>
        </div></Reveal>
        <div>
          <Reveal><p className="text-lg text-slate-300 mb-8">I'm Tamiru Takele, a Software Engineering student at Debre Markos University. I enjoy developing modern software applications and exploring technologies that improve people's lives.</p></Reveal>
          <h3 className="font-display text-xl mb-4">My interests</h3>
          <ul className="grid sm:grid-cols-2 gap-3">{interests.map((i, k) => (<Reveal key={i} delay={k * .05}><li className="glass rounded-xl p-4 hover:border-cyan2/60 transition">{i}</li></Reveal>))}</ul>
        </div>
      </div>
    </Section>
  )
}
