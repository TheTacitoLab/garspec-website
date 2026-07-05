export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-cream/85 backdrop-blur-md">
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#hero" className="flex items-center gap-2" aria-label="GarSpec — back to top">
          <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
            <rect width="64" height="64" rx="14" fill="#1A1A2E" />
            <circle cx="32" cy="27" r="9" fill="none" stroke="#C8F000" strokeWidth="5" />
            <path d="M32 36v14" stroke="#C8F000" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <span className="text-lg font-bold tracking-tight text-navy">GarSpec</span>
        </a>
        <nav aria-label="Page sections" className="hidden items-center gap-7 text-sm font-medium text-mist md:flex">
          <a href="#idea" className="transition-colors hover:text-navy">The idea</a>
          <a href="#how" className="transition-colors hover:text-navy">How it works</a>
          <a href="#pricing" className="transition-colors hover:text-navy">Pricing</a>
          <a href="#faq" className="transition-colors hover:text-navy">FAQ</a>
        </nav>
        <a
          href="#early-access"
          className="rounded-full bg-lime px-4.5 py-2 text-sm font-semibold text-navy transition-colors hover:bg-lime-deep"
        >
          Get early access
        </a>
      </div>
    </header>
  );
}
