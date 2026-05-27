# Harika - Creative Technologist Portfolio

This is a modern, performance-focused portfolio website demonstrating a blend of creative visual storytelling and technical execution. The site acts as an interactive resume and showcase for photography, video editing, UI/UX design, and complex web3/AI projects.

## 🚀 Live Demo

[Visit Portfolio Here](#) *(Replace with your actual deployed URL)*

## 🎨 Design & Architecture

The architecture is built on a modern React framework tailored for speed, SEO, and visual fidelity.

### Tech Stack
*   **Framework:** [Next.js 16](https://nextjs.org/) (App Router & Turbopack)
*   **Language:** [TypeScript](https://www.typescriptlang.org/) for type safety and maintainable code.
*   **Styling:** [Tailwind CSS 3/4](https://tailwindcss.com/) using a custom `globals.css` configuration to enforce a cohesive design system and CSS Variables for dynamic theming.
*   **Icons:** Google Material Symbols

### Key Features
*   **Responsive Layouts:** The site gracefully degrades from expansive desktop grids to streamlined mobile views.
*   **Dynamic Theming:** Configured via `globals.css` with a focus on dark mode, utilizing custom color variables (`--primary`, `--background-dark`, etc.).
*   **Sticky Navigation:** Utilizing `sticky top-0` and `scroll-mt-*` for seamless single-page scrolling without obscuring anchors.
*   **Hover States & Micro-interactions:** Broad use of Tailwind's `group`, `group-hover`, and `transition-*` classes to breathe life into image cards and buttons.
*   **Component Structure:**
    *   `app/page.tsx`: The primary landing page featuring the hero section, photo galleries, tech experiments, and 'About' blurb.
    *   `app/hireme/page.tsx`: Dedicated contact/availability page featuring social links.
    *   `app/components/`: Reusable layout structures (`Header.tsx`, `Footer.tsx`).

## 🛠️ Project Highlights Included

*   **Photography & Video:** Links to Behance/Instagram galleries.
*   **AI Fashion Recommendation:** Link to the live PyTorch ML model implementation.
*   **AgriTrust Supply Chain:** Link to a live Web3 decentralized application built on Ethereum.

## 💻 Running Locally

To run the development server locally:

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📦 Building for Production

```bash
npm run build
npm start
```

## 🔗 Connect

*   [LinkedIn](http://www.linkedin.com/in/praharika-chappa-01a841295)
*   [GitHub](https://github.com/praharika26)
*   [Behance](https://www.behance.net/chpraharika)
*   [Instagram](https://www.instagram.com/_harik.a?igsh=cXlxajI3Zmk1cWoy)
