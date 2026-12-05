# Supertallgamer portfolio

Public portfolio for code Supertallgamer has shipped:

- **Gallery** — built for **Red_a_chief_magistrate**
- **Parlamentum Cup** — football World Cup app for Supertallgamer / the Cup

Static Next.js export (`out/`). No Vercel/Railway/Workers required.

## Local

```bash
npm install
npm run dev
```

Build static files:

```bash
npm run build
```

Site files land in `out/`.

## Host on Netlify (from GitHub)

1. Push this repo to GitHub  
2. Open [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**  
3. Choose GitHub → `supertallgame/parlamentum_portfolio`  
4. Netlify should pick up `netlify.toml` automatically:
   - Build command: `npm run build`
   - Publish directory: `out`
5. Deploy  

Site URL will look like `https://something.netlify.app`.

## Stack

Next.js (static export), TypeScript, Tailwind CSS.
