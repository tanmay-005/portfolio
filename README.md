# Tanmay Rana | Portfolio

React + TypeScript + Tailwind CSS v4 + Vite. Full-screen hero, then scrolling sections (About, Experience, Projects, Skills, Certificates, Resume, Talk). The hamburger menu jumps to any section.

**Hero:** uses `src/assets/portrait.jpg` (shown monochrome and faded into black). To use a video of yourself instead, put it at `public/hero.mp4` and set `heroVideo: '/hero.mp4'` in `src/data.ts`.

**Resume:** `public/Tanmay_Rana_Resume.pdf` plus a preview image `src/assets/resume.jpg`. If you update the PDF, regenerate the image too.

## Run locally

```bash
npm install
npm run dev
```

## Edit content

Everything (projects, skills, education, certificates, links) lives in `src/data.ts`.

## Certificates

Each certificate has `<name>.jpg` (the preview shown on the site) and `<name>.pdf` (opened by "Open PDF") in `src/assets/certificates/`.
To add one, drop both files there and add an entry to `certificates` in `src/data.ts`. Current files:

| Certificate | File name |
|---|---|
| MUJ In-House Internship | `internship-muj.pdf` (included) |
| MLOps (360DigiTMG) | `mlops.pdf` |
| CCNA: Enterprise Networking, Security & Automation | `ccna-ensa.pdf` |
| CCNA: Switching, Routing & Wireless Essentials | `ccna-srwe.pdf` |
| CCNA: Introduction to Networks | `ccna-itn.pdf` |
| Introduction to Modern AI | `intro-modern-ai.pdf` |
| Python Essentials 1 | `python-essentials-1.pdf` |
| Python Essentials 2 | `python-essentials-2.pdf` |
| Django Web Framework (Coursera) | `django-coursera.pdf` |
| NPTEL DSA using Python | `nptel-dsa-python.pdf` |

## Deploy

**Vercel:** import the repo, framework preset "Vite", build `npm run build`, output `dist`.
**Netlify:** build command `npm run build`, publish directory `dist`.
Or: `npm run build` and upload the `dist/` folder to any static host.
