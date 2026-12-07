# Bryan Lee J. Sugue — Portfolio

React + Vite + Tailwind CSS v4 + Framer Motion + Lucide.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Customize
- **All content** (name, bio, skills, projects, timeline, services, social links, email) lives in `src/data/portfolio.js`. Items tagged `PLACEHOLDER` need real values.
- **Profile photo:** drop an image in `public/` and set `profile.photo` (e.g. `'/profile.jpg'`).
- **Projects:** edit the `projects` array. Add `image`, `github`, `demo` URLs; leave `null` to hide a link. "View Project" opens a details panel.
- **Contact form:** with no backend it opens the visitor's email app (mailto) and never claims a message was sent. To send for real, copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` (e.g. a Formspree URL).
- **Colors/fonts:** `src/index.css` (`@theme` block).
