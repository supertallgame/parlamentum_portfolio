import type { Project } from "@/lib/projects";

export function ProjectBand({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const reverse = index % 2 === 1;

  return (
    <article
      id={project.slug}
      className={`grid items-stretch gap-0 border-t border-[var(--line)] lg:grid-cols-2 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div
        className="relative min-h-[42vh] overflow-hidden lg:min-h-[70vh]"
        style={{ background: project.accent }}
      >
        <div
          className="absolute inset-0 opacity-40 mix-blend-multiply animate-drift"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 20%, rgba(12,15,18,0.55), transparent 45%),
              radial-gradient(circle at 80% 70%, rgba(12,15,18,0.4), transparent 40%),
              linear-gradient(135deg, transparent 40%, rgba(12,15,18,0.35) 100%)`,
          }}
        />
        <div className="relative flex h-full min-h-[42vh] flex-col justify-end p-8 md:p-12 lg:min-h-[70vh]">
          <p className="font-[family-name:var(--font-display)] text-5xl tracking-tight text-[var(--ink)] md:text-7xl">
            {project.name}
          </p>
          <p className="mt-3 max-w-sm text-sm text-[var(--ink)]/75">
            Made for {project.madeFor}
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-center bg-[var(--panel)] px-8 py-12 md:px-12 md:py-16">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--fog)]">
          Project {String(index + 1).padStart(2, "0")}
        </p>
        <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--paper)] md:text-4xl">
          {project.tagline}
        </h2>
        <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--fog)]">
          {project.summary}
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-xs uppercase tracking-[0.16em] text-[var(--paper)]/70">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex border border-[var(--signal)] bg-[var(--signal)] px-5 py-2.5 text-sm font-medium tracking-wide text-[var(--ink)] transition hover:bg-[var(--signal-deep)]"
            >
              Open live site
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
