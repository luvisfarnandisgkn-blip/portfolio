# Photopoli

A responsive single-page personal portfolio built with React, Vite, plain CSS, and `react-icons`. Personal content and placeholder links are kept together in `src/data/profile.js`. Photos use Picsum placeholders.

## Requirements

- Node.js 18 or newer
- npm

## Install and run

```bash
npm install
npm run dev
```

Open the URL Vite prints in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

Edit `src/data/profile.js` to update your profile, project links, photos, and contact links. Contact URLs and the second project are still placeholders because those details were not supplied. The theme preference is saved in localStorage. The contact form is a local demo and does not send or store submissions. The resume button downloads a plain-text resume generated from the profile data.
