# waitlist-website

This folder contains a static build of the Waitlist website in the `build/` directory. The site is ready to deploy to Vercel as a static site.

## Files added

- `vercel.json` - Vercel configuration that serves the `build/` directory using `@vercel/static`.
- `package.json` - Minimal scripts to run the site locally for testing.
- `README.md` - This file.

## Local testing

Install `serve` (optional) or use the provided npm script which uses `npx`:

```powershell
# From the repository root (waitlist-website folder)
npm run start

# Quick check that build/index.html exists
npm run build:inspect
```

The start script serves the `build/` directory on http://localhost:3000.

## Deploy to Vercel

1. Install the Vercel CLI (optional) or use the Vercel web UI.

```powershell
npm i -g vercel
vercel login
vercel deploy --prod
```

2. Vercel will detect `vercel.json` and deploy the `build/` directory as a static site.

If you want me to connect environment variables, redirects, or custom headers, tell me what you need and I'll update `vercel.json` accordingly.
