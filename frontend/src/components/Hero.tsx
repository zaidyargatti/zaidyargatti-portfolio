export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden
        px-6 pt-30 pb-20 max-w-6xl mx-auto gap-16 md:gap-20
        flex-col md:flex-row"
    >
      {/* Content */}
      <div className="flex-1 min-w-0 relative z-10 max-w-xl md:max-w-none">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-black/10 border border-accent/20
          text-red-500 font-mono text-[11px] uppercase tracking-widest px-4 py-1.5
          rounded-full mb-7 animate-fade-in-up">
          <span className="w-1.5 h-1.5 rounded-full bg-red-800 animate-glow-pulse" />
          Available for work
        </div>

        {/* Heading */}
        <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold
          leading-[1.05] tracking-tight mb-6 text-white animate-fade-in-up delay-100">
          Hey, I'm{' '}
          <span className="text-blue-500">Zaid Yargatti</span>
          <span className="text-white animate-blink ml-0.5">_</span>
        </h1>

        {/* Sub */}
        <p className="font-body text-base md:text-lg text-text-2 leading-relaxed
          max-w-120 mb-10 animate-fade-in-up delay-200">
          Full Stack Developer who crafts clean, fast, and thoughtful digital experiences.
          I turn ideas into reality — pixel by pixel, commit by commit.
        </p>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 mb-14 animate-fade-in-up delay-300">
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-2 bg-blue-500 text-black font-heading font-bold
              text-sm px-7 py-3.5 rounded-lg hover:opacity-85 hover:-translate-y-0.5
              transition-all duration-200"
          >
            View Projects
            <ArrowRight />
          </button>
          <a
            href="/CVZaid.pdf"
            download
            className="flex items-center px-7 py-3.5 border border-border-light rounded-lg
              text-white font-body font-medium text-sm hover:border-blue-500
              hover:bg-accent/5 transition-all duration-200"
          >
            Download CV
          </a>
        </div>
      </div>

      {/* Visual */}
      <div className="relative z-10 flex items-center justify-center
        w-65 h-65 md:w-85 md:h-85 shrink-0
        animate-fade-in-up delay-300">

        {/* Avatar circle */}
        <div className="relative w-64 h-64 md:w-80 md:h-80">
          <div className="absolute inset-0 rounded-full bg-surface border border-border-light
    overflow-hidden flex items-center justify-center z-10">

            <img
              src='/me.jpeg'
              alt="Zaid"
              className="w-full h-full object-cover"
            />

          </div>
          {/* Rotating rings */}
          <div className="absolute -inset-5 rounded-full border border-dashed border-border animate-spin-slow" />
          <div className="absolute -inset-12 rounded-full border border-dashed border-accent/15 animate-spin-slow-rev" />
        </div>

        {/* Float cards */}
        <div className="absolute top-2 -right-4 md:right-[-10%]
          bg-surface border border-border-light rounded-xl px-3 py-2.5
          flex items-center gap-2 text-xs font-body font-semibold text-white whitespace-nowrap z-20">
          <span>⚡</span> Fast Delivery
        </div>
        <div className="absolute bottom-6 -left-4 md:left-[-8%]
          bg-surface border border-border-light rounded-xl px-3 py-2.5
          flex items-center gap-2 text-xs font-body font-semibold text-white whitespace-nowrap z-20">
          <span>🎯</span> Clean Code
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-40
          hover:opacity-80 transition-opacity duration-200"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 4v12M4 10l6 6 6-6" stroke="#606060" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </section>
  )
}

function ArrowRight() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <path d="M2 7.5h11M9 3.5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
