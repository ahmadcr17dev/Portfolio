# Developer Portfolio

A single-page portfolio website for a software engineer, built with plain HTML, Tailwind CSS, and vanilla JavaScript. No framework and no runtime dependencies: Tailwind is compiled once into a small static stylesheet, and the site is deployed as static files on GitHub Pages.

## Features

- Responsive layout with light and dark themes
- Hero, about, experience timeline, education, and achievements
- Expertise and research sections
- Project showcase with case-study modals and live demo links
- Interactive skill matrix covering web, AI, cloud, VR, and developer tools
- Testimonials, working process, pricing plans, and FAQ
- Contact section with email and WhatsApp options, plus a downloadable CV
- SEO metadata, Open Graph cards, canonical URL, and JSON-LD structured data

## Built With

- HTML5
- [Tailwind CSS](https://tailwindcss.com/) v3, compiled with the Tailwind CLI
- Vanilla JavaScript
- WebP images
- [Font Awesome](https://fontawesome.com/) icons
- [Google Fonts](https://fonts.google.com/)
- [GitHub Pages](https://pages.github.com/) hosting

## Project Structure

```
.
├── index.html            # Page markup and SEO metadata
├── src/input.css         # Source styles (edit this)
├── css/styles.css        # Compiled, minified CSS (generated, committed)
├── js/main.js            # Theme, navigation, skills, pricing, case studies, form
├── tailwind.config.js    # Tailwind theme and content paths
├── images/               # Portrait, project screenshots, social share card
├── assets/               # Downloadable CV (PDF)
├── sitemap.xml           # Sitemap to submit in Google Search Console
├── google*.html          # Google Search Console verification file
└── tools/
    └── scan-malware.ps1  # Scans the repo for known malicious files
```

## Run Locally

The compiled CSS is committed, so you can open `index.html` directly in a browser, or serve the folder:

```bash
npx serve .
```

Then open the URL printed in the terminal.

## Development

Requires [Node.js](https://nodejs.org/) 18 or later.

```bash
npm install      # install the Tailwind CLI
npm run dev      # rebuild css/styles.css on every change
npm run build    # one-off minified build
```

Edit styles in `src/input.css` and markup in `index.html`, then run `npm run build` and commit the updated `css/styles.css`. GitHub Pages serves the files as they are, so there is no CI build step.

## Deployment

The site is deployed with GitHub Pages:

1. Open the repository **Settings**
2. Go to **Pages**
3. Choose the `main` branch as the source
4. Save, then open the generated site URL

## Customising

All content lives in `index.html`. To adapt it:

- Edit the text of each section (`#about`, `#research`, `#projects`, `#skills`, `#contact`, and so on)
- Edit project case studies in the `cases` object in `js/main.js`
- Replace the images in `images/` and the CV in `assets/`, keeping the paths in `index.html` in sync
- Update the SEO tags and JSON-LD block in the `<head>`
- Adjust the colour palette through the CSS variables at the top of `src/input.css`, then rebuild

Search `index.html` and `js/main.js` for `FILL:` to find spots that are waiting for real content.

## Security

This repository was previously targeted by a malware dropper that hid a Node.js payload as a font file under `assets/public/fonts/` and added a `.vscode/tasks.json` that ran it automatically when the folder was opened. To guard against that:

- `.gitignore` excludes the known drop paths
- `.vscode/settings.json` turns automatic tasks off
- `tools/scan-malware.ps1` can be run at any time to check the repo:

```powershell
powershell -File tools/scan-malware.ps1
```

If the scan reports anything, delete the listed files and do not restore them.
