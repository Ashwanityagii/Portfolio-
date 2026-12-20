# Ashwani Tyagi — Editorial Monochrome Portfolio

A responsive personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**, featuring an editorial poster hero with your transparent portrait cutout layered in front of bold `ASHWANI TYAGI` background typography and a persistent Dark/Light theme toggle.

## Local Development

```bash
npm install
npm run dev
```

## Pre-Launch Checklist (Do Before Going Live)

1. **Add your Resume PDF:**
   - Place your real resume file at `public/AshwaniTyagiresume.pdf`.
   - Vite automatically copies it into `dist/AshwaniTyagiresume.pdf` so every **Download Resume** button works live.
2. **Update Individual Project Links:**
   - Open `src/data/profile.js` and replace each project's `githubUrl` and `liveUrl` (marked with `// TODO:`).
3. **Verify Production Build:**
   ```bash
   npm run build
   npm run preview
   ```

## Deploy Live (Pick Any Platform)

This repository includes ready-to-use config files for all three major static hosts and uses relative asset paths (`base: './'`).

### Option 1: Vercel (Fastest)
1. Push this project to a GitHub repository.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. `vercel.json` automatically sets the build (`npm run build`), output (`dist`), security headers, and asset caching.
4. Click **Deploy**.

### Option 2: Netlify
1. Push this project to a GitHub repository (or drag-and-drop the built `dist/` folder in Netlify Drop).
2. Import the repository in Netlify — `netlify.toml` automatically configures `npm run build`, `dist`, headers, and redirects.
3. Click **Deploy site**.

### Option 3: GitHub Pages (Automated via Actions)
1. Push this project to a GitHub repository on branch `main`.
2. In your repo: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. The included `.github/workflows/deploy.yml` workflow builds and deploys `dist/` automatically on every push to `main`.
# Portfolio
# Portfolio
# Portfolio-
