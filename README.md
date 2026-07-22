# Portfolio Site — Customization Guide

This is a static, no-build site. Open `index.html` directly in a browser to
preview it, or drag the whole folder into a host like Vercel, Netlify, or
GitHub Pages to publish it.

## Files
- `index.html` — Home page (hero, about, skills, featured projects, certifications, testimonials, FAQ, contact)
- `projects.html` — Full project gallery with category filters
- `services.html` — Services offered + process timeline
- `blog.html` — Blog post grid + newsletter block
- `404.html` — Not-found page
- `style.css` — All shared styles
- `script.js` — All shared interactivity (menu, animations, carousel, FAQ, form, filters)

## What to personalize first
1. **Name & title** — search for "Danish Iqbal" and the role text in each
   HTML file's `<title>`, hero, and footer, and swap in your own.
2. **Contact info** — email, phone, and location appear in the About and
   Contact sections of `index.html`, and in every footer.
3. **Social links** — GitHub/LinkedIn URLs appear in the hero socials and
   footer of every page (search for `github.com/` and `linkedin.com/`).
4. **Photo** — the hero currently shows a "DI" initials avatar
   (`.term-avatar` in `index.html`). Replace it with an `<img>` tag if you'd
   rather use a real photo.
5. **Projects** — edit the cards in `index.html` (featured) and
   `projects.html` (full list). Each card has a `data-tags` attribute used
   by the filter buttons — keep those in sync if you add or remove tags.
6. **Resume** — the "Download CV" button currently shows a placeholder
   alert. Add a real `resume.pdf` file next to `index.html` and change:
   `<a href="#" class="btn btn-solid" id="downloadCv">` to
   `<a href="resume.pdf" download class="btn btn-solid">` (and you can then
   remove the placeholder click handler in `script.js`).
7. **Contact form** — it's front-end only right now (it just shows a
   success message). Connect it to a service like Formspree or EmailJS, or
   your own backend, to actually receive submissions.
8. **Colors/fonts** — all design tokens live at the top of `style.css`
   under `:root` (`--amber`, `--teal`, `--dark`, `--paper`, fonts, etc.).
   Change them there and they'll update across every page.

## Notes
- The site is fully responsive (test down to ~360px width) and respects
  `prefers-reduced-motion`.
- Keyboard focus is visible on all interactive elements for accessibility.
