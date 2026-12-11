import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import gsap from 'gsap'
import { Download, Mail, Rocket, ImagePlus } from 'lucide-react'
import { profile } from '../data'
import { useReducedMotion, useIsMobile } from '../hooks/useReducedMotion'
import Scene from './3d/Scene.jsx'
const Laptop3D = lazy(() => import('./3d/Laptop3D.jsx'))
const TechnologySphere = lazy(() => import('./3d/TechnologySphere.jsx'))
const FloatingObjects = lazy(() => import('./3d/FloatingObjects.jsx'))
const ProfileScene = lazy(() => import('./3d/ProfileScene.jsx'))

export function ProfileImage({ className = '' }) {
  const [ok, setOk] = useState(true)
  return (
    <div className={`relative aspect-square ${className}`}>
      <div className="absolute inset-0 pointer-events-none"><Suspense fallback={null}><ProfileScene /></Suspense></div>
      <div className="absolute inset-[16%] rounded-full p-[3px] bg-gradient-to-br from-volt via-violet to-cyan2 shadow-[0_0_60px_rgba(79,124,255,.5),0_30px_60px_rgba(0,0,0,.6)] transition-transform duration-500 hover:scale-105 hover:-rotate-2">
        {ok ? <img src={`${import.meta.env.BASE_URL}images/profile.png`} alt="Tamiru Takele" className="w-full h-full rounded-full object-cover bg-navy" onError={() => setOk(false)} />
          : <div className="w-full h-full rounded-full bg-navy grid place-items-center text-center p-6 text-sm text-slate-300"><div><ImagePlus className="mx-auto mb-2 text-cyan2" />Add your photo at<br /><code className="text-cyan2">public/images/profile.png</code></div></div>}
      </div>
    </div>
  )
}

export default function Hero() {
  const root = useRef(), reduced = useReducedMotion(), mobile = useIsMobile()
  const [cvMsg, setCvMsg] = useState('')
  useEffect(() => {
    if (reduced) return
    const c = gsap.context(() => gsap.from('.h-in', { y: 40, opacity: 0, stagger: .12, duration: .9, ease: 'power3.out' }), root)
    return () => c.revert()
  }, [reduced])
  const cv = async e => { e.preventDefault(); try { const r = await fetch(profile.cv, { method: 'HEAD' }); const ct = r.headers.get('content-type') || ''; if (r.ok && ct.includes('pdf')) { const a = document.createElement('a'); a.href = profile.cv; a.download = 'Tamiru-Takele-CV.pdf'; a.click(); setCvMsg('') } else setCvMsg('CV not added yet. Put your PDF at public/cv/Tamiru-Takele-CV.pdf') } catch { setCvMsg('Could not load the CV file.') } }
  return (
    <section id="home" ref={root} className="relative min-h-screen grid lg:grid-cols-2 items-center gap-6 px-6 md:px-16 pt-28 pb-12 overflow-hidden">
      <div className="absolute inset-0 -z-0 opacity-90">
        <Scene camera={[0, 1, 7]} sparkles={mobile ? 25 : 70}>
          <Suspense fallback={null}><Laptop3D position={[mobile ? 0 : -2.2, -0.6, 0]} scale={mobile ? .8 : 1} /><TechnologySphere position={[mobile ? 1.8 : 0.6, 1.4, -1]} /><FloatingObjects /></Suspense>
        </Scene>
      </div>
      <div className="relative z-10">
        <p className="h-in text-cyan2 font-bold mb-3">Hi, I'm</p>
        <h1 className="h-in font-display font-extrabold text-5xl md:text-7xl leading-[1.02] glow-text pb-2">Tamiru Takele</h1>
        <p className="h-in mt-4 text-xl md:text-2xl font-display">Software Engineering Student<br />Full-Stack Developer</p>
        <p className="h-in mt-5 max-w-md text-slate-300">I'm passionate about building modern web applications, mobile applications, and intelligent software solutions that solve real-world problems.</p>
        <div className="h-in mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary"><Rocket size={18} />Explore My Work</a>
          <a href={profile.cv} onClick={cv} className="btn btn-ghost glass"><Download size={18} />Download My CV</a>
          <a href="#contact" className="btn btn-ghost glass"><Mail size={18} />Contact Me</a>
        </div>
        {cvMsg && <p role="status" className="mt-3 text-sm text-amber-300">{cvMsg}</p>}
      </div>
      <div className="h-in relative z-10 justify-self-center w-full max-w-[460px]"><ProfileImage /></div>
    </section>
  )
}
