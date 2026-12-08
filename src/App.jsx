import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Education from './components/Education.jsx'
import Services from './components/Services.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
export default function App() {
  useEffect(() => { const f = e => { document.documentElement.style.setProperty('--mx', e.clientX + 'px'); document.documentElement.style.setProperty('--my', e.clientY + 'px') }; addEventListener('pointermove', f); return () => removeEventListener('pointermove', f) }, [])
  return (<><div className="spot" aria-hidden="true" /><Navbar /><main><Hero /><About /><Skills /><Projects /><Education /><Services /><Contact /></main><Footer /></>)
}
