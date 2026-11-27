# Synthex Apps – Central Legal & Privacy Hub (Next.js + TypeScript)

A centralized repository hosting official privacy policies, terms of service, and user data deletion disclosures for mobile applications developed by **Synthex Apps**.

Built with **Next.js (App Router)**, **TypeScript**, and **gray-matter** for rendering Markdown content into static, high-performance HTML pages for **GitHub Pages** (or any static host).

---

## 🌐 Clean, Predictable URLs

Every application has clean, search-engine-friendly URLs ready for Google Play Console and Apple App Store submissions:

| Application | Privacy Policy URL | Terms of Service URL | Data Deletion URL |
| :--- | :--- | :--- | :--- |
| **Legal Portal Hub** | `/` | — | — |
| **Outlexa** | `/outlexa/` | `/outlexa/terms/` | `/outlexa/data-deletion/` |
| **Game of Cards** | `/game-of-cards/` | `/game-of-cards/terms/` | `/game-of-cards/data-deletion/` |
| **Dare Together** | `/dare-together/` | `/dare-together/terms/` | `/dare-together/data-deletion/` |

---

## 🛠️ Architecture & Tech Stack

- **Framework:** Next.js 15 (App Router with Static Site Generation `output: 'export'`)
- **Language:** TypeScript
- **Markdown & Front-Matter:**
  - `gray-matter`: Parses YAML front matter (title, package name, effective date, doc type).
  - `remark` + `remark-html` + `remark-gfm`: Renders GitHub Flavored Markdown (including tables, links, and formatting) to clean HTML.
- **Styling:** CSS Variables with Dark & Light theme responsiveness, mobile optimization, and dedicated `@media print` styling (with a one-click **Print / Save as PDF** button).
- **Deployment:** GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`).

---

## 📁 Repository Directory Structure

```
├── content/                           # Plain Markdown content files
│   ├── shared/                        # Shared boilerplate (security, data deletion, contact info)
│   │   ├── security_boilerplate.md
│   │   ├── data_deletion_boilerplate.md
│   │   └── developer_info.md
│   ├── outlexa/
│   │   ├── index.md                   # Outlexa Privacy Policy (URL: /outlexa/)
│   │   ├── terms.md                   # Outlexa Terms (URL: /outlexa/terms/)
│   │   └── data-deletion.md           # Outlexa Deletion Guide (URL: /outlexa/data-deletion/)
│   ├── game-of-cards/
│   │   ├── index.md                   # Game of Cards Privacy Policy
│   │   ├── terms.md                   # Game of Cards Terms
│   │   └── data-deletion.md           # Game of Cards Data Deletion
│   └── dare-together/
│       ├── index.md                   # Dare Together Privacy Policy
│       ├── terms.md                   # Dare Together Terms
│       └── data-deletion.md           # Dare Together Data Deletion
├── app/
│   ├── globals.css                    # Modern responsive design & print stylesheet
│   ├── layout.tsx                     # Global HTML layout with Header and Footer
│   ├── page.tsx                       # Legal Portal Hub listing all apps
│   ├── [app]/
│   │   └── page.tsx                   # Dynamic route for /[app]/ (Privacy Policy)
│   └── [app]/[doc]/
│       └── page.tsx                   # Dynamic route for /[app]/[doc]/ (Terms, Deletion, etc.)
├── components/
│   ├── Header.tsx                     # Sticky navbar with app dropdown
│   ├── Footer.tsx                     # Centralized footer with legal copyright
│   ├── PolicyHeader.tsx               # App metadata card & tab navigation
│   └── PrintButton.tsx                # Client component for printing/PDF
├── lib/
│   ├── config.ts                      # Central Single Source of Truth for Synthex Apps
│   └── markdown.ts                    # gray-matter & remark markdown processing pipeline
├── .github/workflows/
│   └── deploy.yml                     # Automated Next.js static build & GitHub Pages deployment
├── next.config.mjs                    # Next.js export & basePath config
└── tsconfig.json
```

---

## ⚙️ Central Single Source of Truth (`lib/config.ts`)

Update shared developer contact info, publisher name, or list of apps in [`lib/config.ts`](file:///Users/yogesh/Development/Established/Privacy_Policies/lib/config.ts):

```typescript
export const SITE_CONFIG = {
  developerName: 'Synthex Apps',
  contactEmail: 'yogeshtandan.dev@gmail.com',
  githubUsername: 'yogeshtandan',
  jurisdiction: 'India',
  apps: [ ... ],
};
```

Any changes here automatically update all headers, footers, metadata cards, and inlined markdown placeholders across the entire website.

---

## ➕ How to Add a New App (Under 1 Minute)

When releasing a new app (e.g. `pomodoro-timer`):

1. **Create the content folder:**
   ```bash
   mkdir content/pomodoro-timer
   ```

2. **Add `content/pomodoro-timer/index.md`:**
   ```markdown
   ---
   title: Privacy Policy for Pomodoro Timer
   app_name: Pomodoro Timer
   app_slug: pomodoro-timer
   package_name: com.synthexapps.pomodoro
   doc_type: Privacy Policy
   effective_date: December 1, 2026
   ---

   ## 1. Overview
   [Add app-specific permissions or details...]

   ## 2. Security Practices
   {% include security_boilerplate.html %}

   ## 3. Data Deletion
   {% include data_deletion_boilerplate.html %}
   ```

3. **Add the app to `SITE_CONFIG.apps` in [`lib/config.ts`](file:///Users/yogesh/Development/Established/Privacy_Policies/lib/config.ts)** so it displays in the navigation bar and home page.

4. **Add any optional extra pages** like `content/pomodoro-timer/terms.md` or `content/pomodoro-timer/data-deletion.md`. Next.js automatically generates the static pages at build time.

---

## 🚀 Local Development & Static Export

- **Start local development server:**
  ```bash
  npm run dev
  ```
  Visit [http://localhost:3000](http://localhost:3000)

- **Test Static Export Build:**
  ```bash
  npm run build
  ```
  Generates production-ready static HTML files inside the `out/` directory.

---

## 🚢 GitHub Pages Deployment

1. Push your changes to GitHub:
   ```bash
   git add .
   git commit -m "Convert legal portal to Next.js (TypeScript) + gray-matter"
   git push origin main
   ```

2. In your GitHub repository:
   - Go to **Settings > Pages**.
   - Under **Build and deployment > Source**, choose **GitHub Actions**.
   - The workflow in `.github/workflows/deploy.yml` will automatically build the static export and deploy it live to GitHub Pages.
