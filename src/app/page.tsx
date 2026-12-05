import { HeroVisual } from "@/components/hero-visual";
import { ProjectBand } from "@/components/project-band";
import { SiteNav } from "@/components/site-nav";
import { projects } from "@/lib/projects";

export default function HomePage() {
  return (
    <main>
      <section className="relative isolate min-h-[100svh] overflow-hidden bg-[var(--ink)]">
        <SiteNav />
        <HeroVisual />

        <div
          className="pointer-events-none absolute inset-0 -z-20 opacity-[0.22] mix-blend-soft-light"
          aria-hidden
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.65'/%3E%3C/svg%3E")`,
            backgroundSize: "220px 220px",
          }}
        />

        <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-[56svh] md:px-8 md:pb-24 md:pt-[58svh]">
          <p className="font-[family-name:var(--font-display)] text-5xl leading-[0.92] tracking-tight text-[var(--paper)] opacity-0 animate-rise md:text-7xl lg:text-8xl">
            SUPERTALLGAMER
          </p>
          <p
            className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--fog)] opacity-0 animate-rise md:text-xl"
            style={{ animationDelay: "120ms" }}
          >
            Selected sites I coded — a gallery built for Red_a_chief_magistrate,
            and a World Cup football app built for myself.
          </p>
          <div
            className="mt-10 opacity-0 animate-rise"
            style={{ animationDelay: "240ms" }}
          >
            <a
              href="#work"
              className="inline-flex border border-[var(--signal)] bg-[var(--signal)] px-6 py-3 text-sm font-medium tracking-wide text-[var(--ink)] transition hover:bg-[var(--signal-deep)]"
            >
              See the work
            </a>
          </div>
        </div>
      </section>

      <section id="work" className="bg-[var(--ink)]">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
          <h1 className="font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--paper)] md:text-4xl">
            Work
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--fog)] md:text-base">
            Two shipped web projects. Open each live site from the bands below.
          </p>
        </div>
        {projects.map((project, index) => (
          <ProjectBand key={project.slug} project={project} index={index} />
        ))}
      </section>

      <footer className="border-t border-[var(--line)] bg-[var(--ink)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="font-[family-name:var(--font-display)] text-sm tracking-[0.18em] text-[var(--paper)]">
            SUPERTALLGAMER
          </p>
          <p className="text-sm text-[var(--fog)]">
            Portfolio source on{" "}
            <a
              href="https://github.com/supertallgame/parlamentum_portfolio"
              className="text-[var(--signal)] underline underline-offset-4"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </footer>
    </main>
  );
}
