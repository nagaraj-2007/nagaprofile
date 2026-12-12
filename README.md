# Naga Raj — Developer Portfolio (React + Vite)

A fast, responsive developer portfolio built with **React**, **Vite**, **lucide-react**, and **EmailJS**, featuring a dark-first design with light mode toggle, Google Sheets CMS integration, and a printable resume modal.

## Features

- **React + Vite Architecture**: Modular components for Hero, About, Skills, Projects, Journey, Contact, and Resume preview.
- **Dark & Light Themes**: Dark-first palette with accessible contrast and `localStorage` persistence.
- **Google Sheets CMS**: Dynamically loads `Skills`, `Projects`, and `Journey` from Google Sheets via `opensheet.vercel.app`, with local fallbacks.
- **Interactive Project Filtering**: Filter featured projects by technology (`All`, `Flutter`, `Firebase`, `APIs & Sheets`).
- **Printable Resume Modal**: Built-in resume preview with `Print / Save PDF` support.
- **Scroll-Spy & Reveal Animations**: `IntersectionObserver`-based active navigation state and scroll animations with `prefers-reduced-motion` support.
- **EmailJS Contact Form**: Client-side validation, disposable domain filtering, loading state, and inline accessible status feedback.

## Project Structure

```text
nagaprofile/
├── index.html                  # Vite HTML entry
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite config (relative base for GitHub Pages)
├── public/
│   └── assert/                 # Profile portrait & Flutter app screenshots
└── src/
    ├── App.jsx                 # Root layout, theme state, resume modal state
    ├── main.jsx                # React mount point
    ├── index.css               # Design tokens, responsive layout & print styles
    ├── data/
    │   └── portfolioData.js    # Fallback data, Google Sheets URLs & URL sanitizer
    ├── hooks/
    │   └── usePortfolioEffects.js # Scroll-reveal & active-section scroll-spy hooks
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── Journey.jsx
        ├── Contact.jsx
        ├── ResumeModal.jsx
        └── Footer.jsx
```

## Getting Started

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Customization

1. **Google Sheets CMS**: Follow [google-sheets-setup.md](google-sheets-setup.md) and update `SHEET_ID` in `src/data/portfolioData.js`.
2. **Resume**: Update your details in `src/components/ResumeModal.jsx`.
3. **Contact Form**: Update `EMAILJS_CONFIG` in `src/data/portfolioData.js`.

---

Built with React by Naga Raj
