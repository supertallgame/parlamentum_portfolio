import Link from "next/link";

export function SiteNav() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 md:px-8">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-sm tracking-[0.22em] text-[var(--paper)]"
        >
          SUPERTALLGAMER
        </Link>
        <nav className="flex items-center gap-5 text-sm text-[var(--fog)]">
          <a href="#work" className="transition hover:text-[var(--signal)]">
            Work
          </a>
          <a
            href="https://github.com/supertallgame"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-[var(--signal)]"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
