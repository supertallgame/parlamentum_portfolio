/** Full-bleed hero visual: Gallery + Cup as one edge-to-edge plane. */
export function HeroVisual() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[58svh] min-h-[280px] overflow-hidden md:h-[62svh]"
      aria-hidden
    >
      <div className="absolute inset-0 grid grid-cols-2">
        <div
          className="relative overflow-hidden opacity-0 animate-rise"
          style={{ background: "#c9a227", animationDelay: "80ms" }}
        >
          <div className="absolute inset-0 animate-drift bg-[radial-gradient(circle_at_30%_20%,rgba(12,15,18,0.15),transparent_55%)]" />
          <p className="absolute bottom-6 left-5 font-[family-name:var(--font-display)] text-[12vw] leading-none tracking-tight text-[var(--ink)]/25 md:bottom-10 md:left-10 md:text-[7.5vw]">
            GALLERY
          </p>
        </div>
        <div
          className="relative overflow-hidden opacity-0 animate-rise"
          style={{ background: "#3d8b5f", animationDelay: "160ms" }}
        >
          <div className="absolute inset-0 animate-drift bg-[radial-gradient(circle_at_70%_30%,rgba(12,15,18,0.2),transparent_50%)]" />
          <p className="absolute bottom-6 right-5 text-right font-[family-name:var(--font-display)] text-[12vw] leading-none tracking-tight text-[var(--ink)]/25 md:bottom-10 md:right-10 md:text-[7.5vw]">
            CUP
          </p>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[var(--ink)]" />
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[var(--ink)]/50 to-transparent" />
    </div>
  );
}
