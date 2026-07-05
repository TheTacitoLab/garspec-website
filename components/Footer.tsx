export default function Footer() {
  return (
    <footer className="section-dark border-t border-white/10 bg-navy">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden="true">
            <rect width="64" height="64" rx="14" fill="#C8F000" />
            <circle cx="32" cy="27" r="9" fill="none" stroke="#1A1A2E" strokeWidth="5" />
            <path d="M32 36v14" stroke="#1A1A2E" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <span className="font-bold tracking-tight text-white">GarSpec</span>
        </div>
        <nav aria-label="Footer" className="flex items-center gap-6 text-sm text-white/60">
          <a href="mailto:hello@garspec.com" className="transition-colors hover:text-white">
            hello@garspec.com
          </a>
          {/* TODO: link real policy pages before launch */}
          <a href="#" className="transition-colors hover:text-white">Privacy</a>
          <a href="#" className="transition-colors hover:text-white">Terms</a>
        </nav>
        <p className="text-sm text-white/60">© GarSpec 2026</p>
      </div>
    </footer>
  );
}
