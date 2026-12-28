# Shivani Jithesh — Personal Portfolio Website

A clean, responsive, dark-mode-enabled personal portfolio showcasing selected web development and data projects.

## Files
- `index.html` — Semantic page layout (Hero, About, Projects, Skills, Contact, Modal)
- `styles.css` — Responsive editorial design system with light/dark theme tokens
- `script.js` — Theme persistence, project filtering, case-study modal, email copy, scroll reveal, and contact form
- `assets/` — Local project preview thumbnails

## Customize Your Details
1. Open `index.html` and update your **degree / college name** under the **About** section.
2. Optionally add a **LinkedIn URL**, **profile photo**, or **resume PDF** link inside the Hero or About cards.
3. Update or add project details in `PROJECT_DETAILS` inside `script.js`.

## Preview Locally
Open `index.html` directly in any browser, or serve it locally with Python:
```powershell
cd Portfolio
python -m http.server 8000
```
Then visit `http://127.0.0.1:8000`.

## Publish Free (GitHub Pages or Render Static Site)
1. Push the `Portfolio` folder to a GitHub repo (e.g. `sivanijithesh-afk/portfolio` or `sivanijithesh-afk/sivanijithesh-afk.github.io`).
2. Enable **GitHub Pages** (`Settings → Pages → Deploy from main branch`), **or** create a **Render Static Site** connected to the repo with no build command and publish directory `.`.
