# Vishal Kumar — Developer Portfolio

A dark, glassmorphism portfolio built with **React + Vite + Framer Motion + Lucide icons**.

## Run it

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the production build
```

## Customize

| What | Where |
| --- | --- |
| All text, skills, projects, links, education | `src/data/portfolio.js` |
| Profile photo | replace `public/profile.jpg` |
| Resume (Download button) | replace `public/resume.pdf` |
| Colors and fonts | CSS variables at the top of `src/index.css` |
| Page title / SEO tags | `index.html` |

### Live demo buttons
Each project in `portfolio.js` has `live: ""`. Add a deployed URL, e.g. `live: "https://my-app.vercel.app"`, and a **Live Demo** button appears. Until then a disabled "Demo coming soon" button is shown, so there are no dead links.

### Quick Chat App link
Its GitHub link currently points to your profile. Update `github` in `portfolio.js` to the exact repo URL.

### Contact form
The form opens the visitor's email app with the message pre-filled (no backend needed). To receive messages directly, connect Formspree or EmailJS inside `handleSubmit` in `src/components/Contact.jsx`.

## Deploy (free)
- **Vercel / Netlify:** import the GitHub repo. Build command `npm run build`, output directory `dist`.
- After deploying, add the live URL to your GitHub repo and LinkedIn.

## Features
Animated gradient background, mouse-following spotlight, scroll-reveal and staggered card animations, typing effect, interactive skill and project cards, glowing profile ring, animated mobile menu, scroll progress bar, reduced-motion support, skip link, semantic HTML and SEO meta tags.
