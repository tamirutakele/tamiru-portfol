import Reveal from './Reveal.jsx'
export default function Section({ id, title, intro, children }) {
  return (<section id={id} className="relative z-10 px-6 md:px-16 py-24 max-w-7xl mx-auto">
    <Reveal><h2 className="font-display font-extrabold text-4xl md:text-5xl mb-3">{title}</h2>{intro && <p className="text-slate-400 max-w-xl mb-12">{intro}</p>}</Reveal>
    {children}</section>)
}
