export type Project = {
  slug: string;
  name: string;
  tagline: string;
  madeFor: string;
  summary: string;
  stack: string[];
  liveUrl?: string;
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "gallery",
    name: "Gallery",
    tagline: "A dual wall for staff frames and player uploads.",
    madeFor: "Red_a_chief_magistrate",
    summary:
      "Built a full gallery product: admin desk, player accounts, personal walls, watermarked full-resolution display, download controls, and Railway volume storage so uploads survive deploys.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Sharp", "Railway"],
    liveUrl: "https://redachiefmagistrate.up.railway.app",
    accent: "#c9a227",
  },
  {
    slug: "parlamentum-cup",
    name: "Parlamentum Cup",
    tagline: "Football World Cup site for live matches and teams.",
    madeFor: "Supertallgamer · World Cup",
    summary:
      "Coded the Cup web app for myself and the World Cup: live match wall, player registration, team desk with invite codes, country squads, and an admin room to run the tournament.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Railway", "Postgres"],
    liveUrl: "https://parlamentum-cup.up.railway.app",
    accent: "#3d8b5f",
  },
];
