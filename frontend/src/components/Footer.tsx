export default function Footer() {
  return (
    <footer className="border-t border-border py-7 px-6">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="font-heading text-base font-bold text-blue-500 tracking-tight">Zaid Yargatti</span>
          <span className="font-mono text-[11px] text-text-3">
            © {new Date().getFullYear()} — All rights reserved.
          </span>
        </div>
        <span className="font-mono text-[11px] text-text-3 flex items-center gap-1">
          Built with React + Vite + Tailwind
          <span className="text-rose-500 ml-1">♥</span>
        </span>
      </div>
    </footer>
  )
}
