# Shaik Rafi — Personal 3D Portfolio

**Live Website:** https://rafisk7867.github.io/  
**GitHub Profile:** https://github.com/RAFISk7867  
**LinkedIn:** https://www.linkedin.com/in/rafishaik77/  
**Contact:** skrafi39917@gmail.com

A cinematic, dark obsidian, interactive 3D personal portfolio showcasing AI & Data Science engineering, Full Stack web development, SAP certifications, internships, hackathon milestones, and academic achievements.

## Highlights

- **Obsidian + Champagne Gold & Violet** luxury-tech visual identity
- **Interactive 3D Hero Scene** built with Three.js, React Three Fiber, and Drei (orbital wireframe core, rings, glowing nodes, and constellation particles)
- **Fluid Motion System** using Framer Motion, GSAP ScrollTrigger, Lenis smooth scroll, custom fine-pointer cursor, magnetic buttons, and 3D tilt cards
- **Dual-Mode Data Architecture**:
  - **GitHub Pages (Default):** Serves the built-in verified snapshot (`client/src/data/portfolioData.js`) instantaneously with zero backend required. The contact form validates input and launches a pre-filled `mailto:` draft to `skrafi39917@gmail.com`.
  - **Full-Stack MERN (Optional):** Connect the included Express + MongoDB backend (`server/`) by setting `VITE_API_BASE_URL` for live database loading, MongoDB message storage, and optional Nodemailer SMTP notifications.
- **Zero Fabrication:** Every project link, Credly badge URL, certificate image, internship detail, and achievement photograph is verified.

## Technology Stack

### Frontend (`client/`)
- React 18, Vite 5, Tailwind CSS 3
- Three.js, React Three Fiber, `@react-three/drei`
- Framer Motion, GSAP (ScrollTrigger), Lenis Smooth Scroll
- Lucide React

### Backend (`server/` — optional for dynamic hosting)
- Node.js, Express 4, MongoDB & Mongoose 8
- Zod validation, Helmet, CORS, rate limiting, Nodemailer

## Project Structure

```text
rafi-portfolio/
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deployment
├── client/                        # React + Vite + R3F frontend
│   ├── public/
│   │   ├── .nojekyll              # Prevents Jekyll filtering on GitHub Pages
│   │   ├── 404.html               # Clean redirect fallback for unknown paths
│   │   ├── favicon.svg
│   │   └── uploads/               # Verified profile photo, resume PDF, covers, certificates
│   └── src/
│       ├── 3d/                    # Interactive WebGL HeroScene & ambient backdrop
│       ├── animations/            # GSAP ScrollTrigger & Framer Motion variants
│       ├── components/            # FloatingNav, Preloader, CustomCursor, Modals, TiltCard
│       ├── data/portfolioData.js  # Auto-synced static snapshot for GitHub Pages
│       ├── hooks/                 # Dual-mode usePortfolioData, useLenis, responsive hooks
│       ├── sections/              # Hero, About, Skills, Projects, Certs, Experience, Achievements, Education, Contact
│       ├── services/              # REST API client wrapper (used when backend URL is set)
│       └── styles/                # Obsidian + Champagne Gold & Violet design tokens
├── server/                        # Optional Express + Mongoose REST API
├── shared/                        # Shared constants & JSDoc typedefs
├── API_DOCS.md                    # Full REST API reference
└── render.yaml                    # Optional Render blueprint for server/
```

## Local Setup

### Prerequisites
- **Node.js** 20+ (tested on Node 22)
- *(Optional for MERN mode)* **MongoDB** local instance or MongoDB Atlas URI

### Frontend Only (Static Mode)
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173`.

### Full-Stack MERN Mode (Optional)
1. Copy `server/.env.example` to `server/.env` and configure `MONGODB_URI` (and optional SMTP variables).
2. Install dependencies:
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```
3. Seed MongoDB:
   ```bash
   npm run seed
   # or reset portfolio collections (preserves messages):
   npm run seed:fresh
   ```
4. Run backend and frontend in separate terminals:
   ```bash
   npm run dev:server
   npm run dev:client
   ```

### Keeping Static Data in Sync
Whenever you update `server/src/data/seedData.js`, regenerate the GitHub Pages snapshot and verify case-sensitive asset paths:
```bash
npm run sync:static
```

## Production Build

```bash
cd client
npm run build
npm run preview
```
The production static bundle is generated in `client/dist/`.

## Deployment — GitHub Pages (GitHub Actions)

This repository is pre-configured to deploy to **https://rafisk7867.github.io/** via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

1. Create a **public** repository named **`RAFISk7867.github.io`** on your personal GitHub account (`https://github.com/RAFISk7867`).
2. Push this project to the `main` branch.
3. In the repository on GitHub, open **Settings → Pages → Build and deployment**.
4. Set **Source** to **GitHub Actions**.
5. Pushing to `main` (or clicking **Run workflow** in the **Actions** tab) builds `client/dist` with Vite (`base: '/'`) and publishes it directly to `https://rafisk7867.github.io/`.

### Optional: Live Contact Form & MongoDB Backend
GitHub Pages hosts static files only — it cannot execute Express or connect directly to MongoDB.
- By default, the contact form validates input and opens a pre-filled email draft to `skrafi39917@gmail.com`.
- To enable server-side MongoDB message storage and Nodemailer SMTP delivery later:
  1. Deploy `server/` to Render (or similar Node.js host) using `render.yaml` and MongoDB Atlas.
  2. Set `CLIENT_ORIGIN=https://rafisk7867.github.io` on the backend.
  3. Add a GitHub Actions repository variable (`Settings → Secrets and variables → Actions → Variables`) named `VITE_API_BASE_URL` pointing to your backend URL (no trailing slash).
  4. Re-run the Pages deployment workflow.

## Security Notes
- `.gitignore` excludes `node_modules/`, `.env` files, `client/dist/`, `server/.data/`, and logs.
- Never commit database URIs, SMTP credentials, or API keys to this public repository.

## API Reference
See [API_DOCS.md](./API_DOCS.md) for backend endpoint contracts.
