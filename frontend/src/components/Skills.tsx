const SKILL_GROUPS = [
  {
    icon: '🎨',
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite','JavaScript',],
  },
  {
    icon: '⚙️',
    title: 'Backend',
    skills: ['Node.js', 'Express','REST APIs', 'WebSockets','JWT Authentication', 'OAuth'],
  },
  {
    icon: '🗄️',
    title: 'Database',
    skills: ['MongoDB', 'Mongoose'],
  },
  {
    icon: '🛠️',
    title: 'Tools & Concepts',
    skills: ['Git', 'GitHub', 'Postman', 'Vercel', 'Render','API Integration'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="border-t border-border bg-bg-2 py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <p className="font-mono text-blue-500 text-xs tracking-widest uppercase mb-5">// skills &amp; tech</p>

        <div className="flex flex-wrap justify-between items-end gap-4 mb-14">
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight text-white">
            What I work with
          </h2>
          <p className="font-body text-text-2 text-sm max-w-xs text-right">
            Tools and technologies I use to bring ideas to life.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_GROUPS.map((g) => (
            <div
              key={g.title}
              className="group bg-surface border border-border-light rounded-xl p-7
                hover:border-blue-500 hover:bg-surface-2 hover:-translate-y-1
                transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{g.icon}</span>
                <h3 className="font-heading text-base font-bold text-white">{g.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[11px] text-text-2 bg-bg-3 border border-border
                      px-2.5 py-1 rounded group-hover:border-accent/20
                      group-hover:text-white transition-all duration-200"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
