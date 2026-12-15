# Nithianandan Yathursan — Data Science Portfolio

Personalized from Aitezaz Sikandar’s MIT-licensed [Portfolio](https://github.com/aitezazdev/Portfolio). Original license retained. Next.js, React, TypeScript, GSAP and Lenis.

## Run locally

Install Node.js 22 LTS (or a compatible supported version), extract this ZIP, open the folder containing package.json in VS Code, then run:

```powershell
npm ci
npm run dev
```

Open http://localhost:3000. To check production compilation: `npm run build`. To preview the production build: `npm run start`.

## Publish

Push this folder to your GitHub repository, import it into Vercel as a Next.js project, and deploy. Set `NEXT_PUBLIC_SITE_URL` in Vercel to your actual deployed URL and redeploy. No mail credentials or API keys are required. Contact form opens Gmail compose, and the visitor presses Send. GitHub Pages alone does not run this Next.js server; Vercel is recommended to preserve the portrait route and original transitions.

## Edit content

- `src/lib/site.ts`: identity, social links, navigation
- `src/lib/projects.ts`: five projects, repositories, case study text and video demos
- `src/components/sections/AboutMe.tsx`: education, achievements, certifications and text-only volunteering
- `src/components/sections/TechStack.tsx`: skills
- `public/profile.webp`: portrait
- `public/resume.pdf`: public CV (referee details and telephone removed)

Projects use animated typography, not screenshots. The MediRecord description follows the requested medical-note quality checker, which differs from the supplied CV description. Verify the public CV and project descriptions before publishing.

## Validation

Source syntax and archive integrity are checked. Full dependency installation, Next.js production build and browser rendering require a local or CI environment with npm registry access.
