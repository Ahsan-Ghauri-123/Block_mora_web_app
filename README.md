# BlockMora website

Official static website for the BlockMora mobile game. It publishes the landing page, privacy policy, terms, and support notes. It is a separate project from the React Native game.

The privacy policy describes only behaviour found in the game source. A developer name and support email are not in that source, so those fields are marked as still required.

## Requirements

- Windows
- Node.js 22 or newer
- npm

## Local development

```powershell
cd "C:\Users\GamaZone\Desktop\blockmora-web"
npm install
npm run dev
```

Open http://localhost:3000

Privacy policy: http://localhost:3000/privacy-policy

## Production build

```powershell
cd "C:\Users\GamaZone\Desktop\blockmora-web"
npm run build
```

`npm run build` writes a static site to `out/`. The Next.js config uses `output: "export"`.

## Public site URL

Before a production deploy, set the public origin so canonical links, Open Graph URLs, the sitemap, and robots.txt use the real address:

```powershell
$env:NEXT_PUBLIC_SITE_URL = "https://your-domain.example"
npm run build
```

If the variable is missing, those URLs use `http://localhost:3000`.

## Deploy to Vercel

This project is not deployed from here. To deploy after you approve it:

```powershell
cd "C:\Users\GamaZone\Desktop\blockmora-web"
npm install -g vercel
vercel login
vercel
```

For a production deployment:

```powershell
vercel --prod
```

In the Vercel project settings, set `NEXT_PUBLIC_SITE_URL` to the production origin, then redeploy so the sitemap matches that origin.

The public privacy policy URL will be:

`https://<your-vercel-domain>/privacy-policy`

Put that exact URL in Google Play Console. The page does not require a login.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Local development server |
| `npm run build` | Static production export |
| `npm run lint` | ESLint |

## Stack

Next.js 16 App Router, TypeScript, Tailwind CSS, Lucide React. No database, authentication, or website advertising.
