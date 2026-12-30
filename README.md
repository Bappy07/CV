# Mahafuzur Rahaman Bappy – Professional Portfolio

A modern, responsive personal portfolio website built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

This project is designed as a professional, recruiter-friendly portfolio for entry-level opportunities. Personal details, contact information, and project content are managed from a single configuration file.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** (icons)

## Project Structure

```text
app/
  layout.tsx        # Root layout, fonts, SEO metadata
  page.tsx          # Main page (assembles sections)
  globals.css       # Global styles
  not-found.tsx     # Professional 404 page
  icon.svg          # Favicon/app icon
components/         # Reusable UI sections
config/
  site.ts           # Central editable configuration (name, contact, projects, etc.)
public/
  cv.pdf            # Downloadable CV (replace with your own PDF)
```

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
```

### 4. Start the production server (after build)

```bash
npm run start
```

### 5. Run lint

```bash
npm run lint
```

## Customize Your Information

Edit the central configuration file:

- `config/site.ts`

Update the following before sharing publicly:

- **Email** (`email`)
- **Phone** (`phone` and `phoneDisplay`)
- **LinkedIn URL** (`linkedin`)
- **Site URL** (`siteUrl`) – set this to your final deployed URL (for SEO/Open Graph)
- **CV file** – replace `public/cv.pdf` with your real CV PDF (keep the filename or update `cvPath`)
- **Profile photo (optional)** – place an image in `public/` (for example `public/profile.jpg`) and set `profileImage: "/profile.jpg"` in `config/site.ts`

> Note: The project intentionally uses placeholders for contact details until you provide real information.

## Deployment (Vercel)

This project is ready to deploy on Vercel.

### Option A: Deploy with Vercel Dashboard (recommended)

1. Push this project to a GitHub repository.
2. Go to [https://vercel.com/new](https://vercel.com/new).
3. Import the repository.
4. Keep the default settings (Framework Preset: **Next.js**).
5. Click **Deploy**.
6. After deployment, update `siteUrl` in `config/site.ts` with your live URL and redeploy.

### Option B: Deploy with Vercel CLI

1. Install/login (if needed):
   ```bash
   npm i -g vercel
   vercel login
   ```
2. From the project folder, run:
   ```bash
   vercel
   ```
3. For a production deployment:
   ```bash
   vercel --prod
   ```
4. Update `siteUrl` in `config/site.ts` with the live URL, then redeploy.

## Quality Checklist

- [x] Responsive layout (mobile, tablet, desktop)
- [x] Working navigation and section anchors
- [x] Real downloadable CV (`public/cv.pdf`)
- [x] Configurable contact links (email, phone, LinkedIn)
- [x] SEO and Open Graph metadata
- [x] Professional 404 page
- [x] No hardcoded secrets

## Notes

- No fake work experience, certificates, or achievements are included.
- Academic projects are presented as academic/practical projects.
- The site is intentionally professional and non-developer-focused.
