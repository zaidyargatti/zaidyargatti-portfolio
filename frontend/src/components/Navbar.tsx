import { useState, useEffect } from 'react'

const NAV_LINKS = ['About', 'Skills', 'Projects', 'Contact']

const scrollTo = (id: string) =>
  document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled ? 'bg-bg/85 backdrop-blur-lg border-b border-border' : 'border-b border-transparent'}`}
    >
      <div className="max-w-6xl mx-auto px-6 h-17 flex items-center gap-8">

        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 font-heading text-xl font-bold tracking-tight text-white shrink-0"
        >
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-glow-pulse" />
          Zaid Yargatti
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1 ml-auto">
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <button
                onClick={() => scrollTo(l)}
                className="font-body text-sm font-medium text-text-2 hover:text-white
                  px-4 py-2 rounded-lg hover:bg-surface transition-all duration-200"
              >
                {l}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="mailto:zaidyargatti1@gmail.com"
          className="hidden md:flex items-center bg-blue-500 text-black font-heading font-bold
            text-xs uppercase tracking-widest px-5 py-2.5 rounded-lg
            hover:opacity-85 hover:-translate-y-0.5 transition-all duration-200 shrink-0"
        >
          Hire Me
        </a>

        {/* Burger */}
        <button
          className="md:hidden ml-auto flex flex-col gap-1.25 p-1"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5.5 h-0.5 bg-white rounded transition-transform duration-300
            ${open ? 'translate-y-1.75 rotate-45' : ''}`} />
          <span className={`block w-5.5 h-0.5 bg-white rounded transition-opacity duration-300
            ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-5.5 h-0.5 bg-white rounded transition-transform duration-300
            ${open ? '-translate-y-1.75 -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-bg-2 border-t border-border px-4 pb-5 pt-3 flex flex-col gap-1 animate-fade-in">
          {NAV_LINKS.map((l) => (
            <button
              key={l}
              onClick={() => { scrollTo(l); setOpen(false) }}
              className="font-body text-base font-medium text-text-2 hover:text-white text-left
                px-3 py-3 border-b border-border last:border-0 transition-colors duration-200"
            >
              {l}
            </button>
          ))}
          <a
            href="mailto:zaidyargatti1@gmail.com"
            className="mt-3 block text-center bg-blue-500 text-black font-heading font-bold
              text-sm uppercase tracking-wider py-3 rounded-lg"
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  )
}
