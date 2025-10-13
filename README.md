# Sai Pradeep — Personal Portfolio

> A modern, responsive portfolio website showcasing projects, certifications, skills and contact details.


## ✨ Highlights

- Glass / Frosted Neon UI — modern frosted panels with neon accents for a professional, unique look.
- Interactive Hero — DPR-aware particle background with pointer interactivity and a typed subtitle.
- Projects & Certifications — dynamic cards with animated hover overlays and deep links opening in new tabs.
- Responsive & Accessible — built with Tailwind CSS and Framer Motion; keyboard-focus friendly and mobile-first.


## 🧭 Live Preview

Open the local dev server after installing dependencies (see below). The site is developed and tested on Windows (PowerShell).


## 🛠 Tech Stack

- React + Vite
- Tailwind CSS
- Framer Motion (animations)
- typed.js (typing subtitle)
- Canvas 2D (custom particle background)
- React Icons


## 🚀 Quick start (Windows PowerShell)

1. Install dependencies

```powershell
cd "c:\Users\ASUS\OneDrive\Desktop\REACT PROJECTS\my_portfolio\project"
npm install
```

2. Start dev server

```powershell
npm run dev
```

3. Build for production

```powershell
npm run build
```

4. Preview production build locally

```powershell
npm run preview
```


## 🧩 Project Structure (important files)

- `src/components/` — React components: `Hero.jsx`, `About.jsx`, `Portfolio.jsx`, `Resume.jsx`, `Contact.jsx`, `Skills.jsx`, etc.
- `src/data/portfolioData.js` — All data that drives the site (personal info, trainings, projects, certifications).
- `index.html`, `vite.config.ts`, `tailwind.config.js` — build & styling config.


## 🎨 Customize

- Update content: edit `src/data/portfolioData.js` to change personal info, projects, certifications.
- Theme: Tailwind dark mode is used. Toggle by adding/removing the `dark` class on `<html>` or implement a theme toggle.
- Particle background: tune parameters in `src/components/Hero.jsx` (particle count, colors, alpha) for different moods.
- Cards: `src/components/Portfolio.jsx` contains the card layout and animations.


## ♿ Accessibility & Performance Tips

- Ensure meaningful `alt` text for images in `portfolioData.js`.
- Add `rel="noopener noreferrer"` to external links (already done).
- To reduce CPU on low-end devices, add a toggle to disable particles and/or reduce particle count.


## 🧪 Testing & Linting

- Typecheck (TypeScript):

```powershell
npx tsc --noEmit -p tsconfig.app.json
```

- Run ESLint (if configured):

```powershell
npm run lint
```


## 🪪 Deployment

The generated `dist/` folder can be hosted on Netlify, Vercel, GitHub Pages, or any static host. Example: Vercel integrates directly with `npm run build`.


## 🤝 Contributing

Feel free to open issues, suggest UI improvements, or submit pull requests. For larger changes (theme overhaul or major layout changes) please open an issue first so we can discuss the approach.


## 📬 Contact

- Email: saipradeepvarry79979@gmail.com
- LinkedIn: https://www.linkedin.com/in/saipradeepvarry79979/


---

Made with ❤️ and a lot of Tailwind.
