# Lakma Shruthilaya — Portfolio Website

A modern, responsive developer & data analytics portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, **React Hook Form**, and **Zod**.

## Resume Details Included

- **Profile**: Lakma Shruthilaya — Recent B.Tech (ECE, 2026) graduate focused on SQL, Snowflake, Python, MySQL, and Power BI.
- **Projects**:
  - *Online Order Data Warehouse* (SQL, Snowflake · Sep 2026)
  - *Zepto Sales Analysis* (Snowflake, SQL, Power BI · Oct 2026)
  - *Sample Editable Template* (ready to swap in `src/data/projects.ts`)
- **Education**: CMR Engineering College (8.21 CGPA), Impulse Junior College (93.4%), Telangana Social Welfare Residential School (10 CGPA).
- **Certifications**: HackerRank SQL (Basic) & HackerRank SQL (Intermediate) with direct verification links.

## Editable Data Files

Update your content cleanly without modifying UI components:

- `src/data/personal.ts` — Name, headline, bio, contact info, GitHub/LinkedIn URLs, stats
- `src/data/skills.ts` — Skill categories & levels
- `src/data/experience.ts` — Timeline entries (includes an editable placeholder for new roles)
- `src/data/projects.ts` — Featured projects, thumbnails, GitHub & live demo URLs
- `src/data/education.ts` — Education and certifications
- `public/Lakma_Shruthilaya_Resume.pdf` — Downloadable PDF resume

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## GitHub Setup

```bash
git init
git add .
git commit -m "Initial portfolio setup"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add environment variables in **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-portfolio.vercel.app`)
   - `RESEND_API_KEY` (optional, for live email delivery from `/api/contact`)
   - `CONTACT_TO_EMAIL` (e.g. `lakmashruthilaya@gmail.com`)
   - `CONTACT_FROM_EMAIL` (`Portfolio Contact <onboarding@resend.dev>` or your verified domain)
4. Click **Deploy**.
# my-portfolieo
