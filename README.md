# 🚀 Sai Pradeep — Personal Portfolio

> A modern, interactive 3D developer portfolio built with React, TypeScript, Tailwind CSS, Framer Motion, and Canvas 2D — featuring a runtime career timeline, dynamic age calculation, 3D showcases, and automated GitHub Pages deployment.

[![Live Site](https://img.shields.io/badge/Live%20Portfolio-GitHub%20Pages-fa7325?style=for-the-badge&logo=github&logoColor=white)](https://saipradeepvarry.github.io/Pradeep-s_Portfolio/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12-EC6EAD?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

---

## 🌐 Live Demo

- **Production Site:** [saipradeepvarry.github.io/Pradeep-s_Portfolio](https://saipradeepvarry.github.io/Pradeep-s_Portfolio/)
- **Source Repository:** [github.com/saipradeepvarry/Pradeep-s_Portfolio](https://github.com/saipradeepvarry/Pradeep-s_Portfolio)

---

## ✨ Key Features

### 🧊 3D Interactive Experience & Motion
- **3D Glassmorphic Loader (`Loader.jsx`):** 3.8-second animated intro featuring a 6-sided rotating CSS 3D glass cube, counter-orbiting tilted gyroscope rings, aurora glow, and a live `0% → 100%` eased progress bar.
- **Interactive 3D Hero (`Hero.jsx`):** DPR-aware Canvas 2D particle constellation (adapts automatically to light/dark themes and pointer attraction), cursor-tilting 3D centerpiece card, floating 3D cubes, receding perspective grid floor, live role/experience pills, and multi-phrase `Typed.js` subtitle.
- **3D Sidebar & Top Navigation (`Sidebar.jsx`, `Navbar.jsx`, `ScrollProgress.jsx`):** Cursor-reactive 3D identity card with an orbiting halo ring around the headshot avatar (`ProfileAvatar.jsx`), gliding `layoutId` active section pills, persistent dark/light theme toggle (`useDarkMode.js`), and a glowing top scroll-progress line with a leading arrow indicator (`useScrollProgress.js`).

### 📅 Runtime Date, Age & LinkedIn-Style Career Timeline
- **Centralized Local-Calendar Date Engine (`dateUtils.ts` & `useCurrentDate.ts`):**
  - Calculates exact age dynamically from Date of Birth (`06 July 2002`) with zero UTC off-by-one drift and automatic midnight refresh (`DynamicAge.jsx`).
  - Computes LinkedIn-style inclusive month/year durations (`9 mos`, `1 yr 2 mos`, `2 yrs 4 mos`) for active `"Present"` roles (`TriNet`) while keeping completed roles (`FinalLayer`, `Explorers Company Private Limited`) fixed at their historical end dates.
  - Merges intervals across roles to calculate non-overlapping total career experience dynamically.
- **Career Timeline (`Experience.jsx` & `CompanyLogo.jsx`):** Vertical timeline with pulsing active indicator, `"Present"` badge, custom SVG company logos, location/work-mode metadata, expandable/collapsible descriptions, and skill tags.

### 🛠️ Skills, Resume, 3D Showcase & Contact
- **Dynamic Technical Skills (`Skills.jsx`):** Category filter tabs (`All`, `Frontend`, `Backend & DB`, `Design & Core`), branded technology icons, `useInView`-triggered count-up percentages, and animated shimmer bars.
- **Resume & Quick Preview Modal (`Resume.jsx`):** Education and Trainings timelines (featuring the `2021 – 2024` Full Stack Development Core Program), live 4-tile Resume Snapshot, Google Drive View/Download links, and a centered Quick Preview modal (`Esc`, backdrop click, and explicit Close controls).
- **3D Certifications & Projects (`Portfolio.jsx`):**
  - **Featured MCA Major Project:** Spotlight 3D showcase for **AgroTech AI** with live deployment and GitHub repository links.
  - **3D Tilt & Spotlight Glare Cards:** Custom spring-physics 3D cards with matted gallery frames for 6 certifications and browser-window mockup frames for 10 deployed web applications.
- **Contact & Interactive Map (`Contact.jsx`):** Gradient-bordered contact cards with one-click **Copy** buttons for email and phone, a dark-mode-adaptive Google Maps embed with `IST (UTC+5:30)` badge, and an interactive `Typed.js` CTA banner.

---

## 🧩 Project Structure

```text
project/
├── .github/
│   └── workflows/
│       └── pages.yml              # GitHub Actions build & deploy to GitHub Pages
├── src/
│   ├── assets/
│   │   ├── agrotech-ai.png        # AgroTech AI featured project banner
│   │   └── profile-photo.jpg      # Profile headshot asset
│   ├── components/
│   │   ├── About.jsx              # Bio, dynamic age, live stats & 3D pillars
│   │   ├── CompanyLogo.jsx        # Custom SVG company emblems with image fallback
│   │   ├── Contact.jsx            # Contact cards, copy actions & adaptive map
│   │   ├── DynamicAge.jsx         # Reusable runtime age display
│   │   ├── Experience.jsx         # LinkedIn-inspired career timeline
│   │   ├── Hero.jsx               # 3D parallax stage & particle canvas
│   │   ├── Loader.jsx             # 3D cube & gyroscope preloader
│   │   ├── Navbar.jsx             # Top responsive navigation & theme toggle
│   │   ├── Portfolio.jsx          # AgroTech AI spotlight + 3D cert/project cards
│   │   ├── ProfileAvatar.jsx      # Reusable double-ring headshot frame
│   │   ├── Resume.jsx             # Snapshot, Quick Preview modal & timelines
│   │   ├── ScrollButtons.jsx      # Floating scroll-to-top/bottom controls
│   │   ├── ScrollProgress.jsx     # Glowing top progress bar with arrow tip
│   │   ├── Sidebar.jsx            # Desktop 3D sidebar & gliding nav
│   │   └── Skills.jsx             # Filterable skill cards & count-up bars
│   ├── data/
│   │   └── portfolioData.js       # Personal info, experience, skills, projects & certs
│   ├── hooks/
│   │   ├── useActiveSection.js    # Viewport scroll-spy hook
│   │   ├── useCurrentDate.ts      # Midnight-refreshing local Date hook
│   │   ├── useDarkMode.js         # Persistent dark/light theme hook
│   │   └── useScrollProgress.js   # Page scroll percentage hook
│   ├── utils/
│   │   └── dateUtils.ts           # Timezone-safe age & duration calculation utilities
│   ├── App.tsx                    # Root layout & loader orchestration
│   ├── index.css                  # Tailwind directives & custom utilities
│   └── main.tsx                   # React entry point
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.app.json
└── vite.config.ts                 # Vite config with relative base ('./') for Pages
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** `20+` (recommended) and **npm**

### 1. Clone the repository
```bash
git clone https://github.com/saipradeepvarry/Pradeep-s_Portfolio.git
cd Pradeep-s_Portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

### 4. Available Scripts
| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite local development server with HMR |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |
| `npm run typecheck` | Run TypeScript strict type-checking (`tsc --noEmit`) |
| `npm run lint` | Run ESLint across the codebase |

---

## ⚙️ Customization

- **Personal Details, Career & Projects:** Edit `src/data/portfolioData.js` to update `personalInfo` (including `dateOfBirth`, `resumeLink`, `profileImage`), `experiences`, `skills`, `education`, `trainings`, `certifications`, and `projects`.
- **Theme & Colors:** Light/dark theme tokens and `primary`/`secondary` brand colors are configured in `tailwind.config.js` (`darkMode: 'class'`).
- **Date Calculations:** All runtime age and employment duration logic lives in `src/utils/dateUtils.ts`.

---

## 🚢 Deployment (GitHub Pages)

This repository includes an automated workflow at `.github/workflows/pages.yml` triggered on pushes to `main`:
1. Checks out the repository and configures GitHub Pages (`actions/configure-pages@v4`).
2. Installs dependencies on Node.js 20 (`npm ci`) and runs `npm run build`.
3. Uploads `dist/` (`actions/upload-pages-artifact@v3`) and deploys (`actions/deploy-pages@v4`).
4. Uses `base: './'` in `vite.config.ts` so static assets resolve properly under `/Pradeep-s_Portfolio/`.

---

## 📬 Contact

- **Name:** Sai Pradeep Varri
- **Email:** saipradeepvarry79979@gmail.com
- **LinkedIn:** [linkedin.com/in/saipradeepvarry79979](https://www.linkedin.com/in/saipradeepvarry79979/)
- **GitHub:** [github.com/saipradeepvarry](https://github.com/saipradeepvarry)
