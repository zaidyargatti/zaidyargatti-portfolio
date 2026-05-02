import { useState } from 'react'

type Project = {
  id: number
  title: string
  type: string
  featured: boolean
  desc: string
  tags: string[]
  bar: string
  link: string
  github: string
}

const PROJECTS: Project[] = [
  {
    id: 1, title: 'Social Media Blogging', type: 'Full Stack', featured: true,
    desc: 'A platform user posts their thoughts, connect with other bloggers and get real time notifications.',
    tags: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    bar: 'from-blue-500 to-black',
    link: 'https://full-stack-blogging-social-media.vercel.app/',
    github:'https://github.com/zaidyargatti/Full-Stack-Blogging-Social-Media-.git',
  },
  {
    id: 2, title: 'Notes web app', type: 'Full Stack', featured: true,
    desc: 'A Note taking web app with google OAuth , real time sync and otp based passwordless login system.It is greate and aounrd 1000+ users can handle.',
    tags: ['React', 'Node.js', 'MongoDB', 'JWT','Google OAuth'],
    bar: 'from-blue-500 to-black',
    link:'https://notes-react-typescript.vercel.app/', 
    github:'https://github.com/zaidyargatti/Notes-React-Typescript.git',
  },
  {
    id: 3, title: 'Task Tracker', type: 'Full Stack', featured: true,
    desc: 'A task management app with personalise tasks folders.',
    tags: ['React', 'Node.js', 'MongoDB', 'REST API'],
    bar: 'from-blue-500 to-black',
    link:'https://full-stack-task-tracker.vercel.app/',
     github:'https://github.com/zaidyargatti/Full_Stack_Task_Tracker.git',
  },
]

const FILTERS = ['All']

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.09.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.268 2.75 1.026A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.026 2.747-1.026.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
      <path d="M1.5 11.5L11.5 1.5M11.5 1.5H6M11.5 1.5V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Projects() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? PROJECTS : PROJECTS.filter((p) => p.type === active)

  return (
    <section id="projects" className="border-t border-border py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <p className="font-mono text-blue-500 text-xs tracking-widest uppercase mb-5">// projects</p>

        <div className="flex flex-wrap justify-between items-end gap-4 mb-10">
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight text-white">
            Things I've built
          </h2>
          <p className="font-body text-text-2 text-sm max-w-xs text-right">
            A selection of projects I've shipped. Each one taught me something new.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`font-mono text-[11px] uppercase tracking-widest px-4 py-2 rounded-full border
                transition-all duration-200
                ${active === f
                  ? 'bg-blue-500  text-black font-semibold'
                  : 'border-border text-text-2 hover:border-border-light hover:text-white'
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="group bg-surface border border-border-light rounded-xl overflow-hidden
                flex flex-col hover:-translate-y-1 hover:border-accent/25 transition-all duration-300"
            >
              {/* Color bar — use bg-gradient-to-r for Tailwind v4 */}
              <div className={`h-1.5 w-full bg-linear-to-r ${p.bar}`} />

              {/* Body */}
              <div className="p-6 flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-heading text-lg font-bold text-white">{p.title}</h3>
                  {p.featured && (
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white
                      bg-black border border-black px-2 py-0.5 rounded-full">
                      Featured
                    </span>
                  )}
                </div>
                <p className="font-body text-text-2 text-sm leading-relaxed mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="font-mono text-[10px] text-text-3 bg-bg-3 border border-border px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-border flex items-center gap-3">
                <a
                  href={p.github}
                  aria-label="GitHub"
                  className="flex items-center justify-center w-8 h-8 rounded-lg border border-border-light
                    text-text-2 hover:text-white hover:border-text-2 hover:bg-surface-2 transition-all duration-200"
                >
                  <GithubIcon />
                </a>
                <a
                  href={p.link}
                  className="ml-auto flex items-center gap-1.5 text-white font-body font-semibold text-sm
                    hover:opacity-70 transition-opacity duration-200"
                >
                  Live Demo <ExternalIcon />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
