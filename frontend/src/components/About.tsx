export default function About() {
  return (
    <section id="about" className="border-t border-border py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <p className="font-mono text-blue-500 text-xs tracking-widest uppercase mb-12">// about me</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left */}
          <div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-6 text-white">
              Crafting digital experiences that{' '}
              <span className="text-blue-500">actually matter</span>
            </h2>

            <p className="font-body text-text-2 leading-relaxed mb-4">
              I'm a Full Stack Developer based in India, passionate about building things that live on the internet.
              I enjoy the whole process — from sketching ideas to deploying products that people love using.
            </p>
            <p className="font-body text-text-2 leading-relaxed">
              When I'm not shipping code, I'm exploring new tech stacks, contributing to open source,
              or vibing with lo-fi while debugging something that "should work".
            </p>

            {/* Info rows */}
            <div className="mt-10 pt-10 border-t border-border flex flex-col gap-4">
              {[
                { label: 'Location', value: 'India 🇮🇳' },
                { label: 'Email',    value: 'zaidyargatti1@gmail.com' },
                { label: 'Status',   value: 'Open to Work ✅' },
              ].map((i) => (
                <div key={i.label} className="flex justify-between items-center">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-text-3">{i.label}</span>
                  <span className="font-body text-sm font-medium text-white">{i.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Code card */}
          <div className="bg-surface border border-border-light rounded-xl overflow-hidden">
            {/* Fake title bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-bg-3 border-b border-border">
              <span className="font-mono text-xs text-text-3">Zaid.config.js</span>
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
            </div>
            <pre className="font-mono text-[13px] leading-relaxed text-text-2 p-5 overflow-x-auto whitespace-pre">{`const developer = {
  name: "Zaid Yargatti",
  role: "Full Stack Developer",

  loves: [
    "Clean Code",
    "Dark Themes",
    "Problem Solving",
    "Open Source",
  ],

  currentlyLearning: [
    "System Design",
    "DevOps",
    "AI/ML",
  ],

  funFact: "I debug with console.log with AI",
};`}</pre>
          </div>

        </div>
      </div>
    </section>
  )
}
