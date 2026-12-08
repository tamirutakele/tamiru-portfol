import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav } from '../data'
export default function Navbar() {
  const [active, setActive] = useState('home'), [open, setOpen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    nav.forEach(n => { const el = document.getElementById(n.toLowerCase()); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4">
      <nav aria-label="Main" className="glass rounded-full px-3 py-2 flex items-center gap-1 max-w-full">
        <a href="#home" className="font-display font-extrabold px-3 glow-text">TT</a>
        <ul className="hidden md:flex">{nav.map(n => (
          <li key={n}><a href={`#${n.toLowerCase()}`} className={`px-4 py-2 rounded-full text-sm transition ${active === n.toLowerCase() ? 'bg-volt/25 text-white shadow-[0_0_18px_rgba(79,124,255,.5)]' : 'text-slate-300 hover:text-white'}`}>{n}</a></li>))}</ul>
        <button className="md:hidden p-2" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <ul className="md:hidden glass absolute top-16 rounded-2xl p-3 w-[calc(100%-2rem)]">{nav.map(n => (
        <li key={n}><a onClick={() => setOpen(false)} href={`#${n.toLowerCase()}`} className={`block px-4 py-3 rounded-xl ${active === n.toLowerCase() ? 'bg-volt/25' : ''}`}>{n}</a></li>))}</ul>}
    </header>
  )
}
