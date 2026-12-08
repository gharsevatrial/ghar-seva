# Ghar Seva

The supplied Ghar Seva React application has been separated into a standard Vite + React + Tailwind CSS project.

## Files

- `src/App.jsx` — original application source, preserved from the supplied TXT file
- `src/main.jsx` — React entry point
- `src/index.css` — Tailwind directives and global base styles
- `index.html` — application HTML entry
- `package.json` — dependencies and scripts
- `vite.config.js` — Vite configuration
- `tailwind.config.js` — Tailwind content configuration
- `postcss.config.js` — PostCSS configuration

## Run locally

Install Node.js, then run:

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

## Important note

The original application source is preserved as-is. This separation provides the project structure needed to run it; it does not turn browser-only demo behavior into a production backend. Authentication, payment processing, persistent multi-user data, and messaging integrations must be connected to real services before accepting live orders or payments.
