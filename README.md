# JCE Portfolio

A responsive React portfolio based on the supplied desktop and mobile UI references, with dark and light themes.

## Run locally

```sh
npm install
npm run dev
```

`npm run build` creates the production output; `npm run lint` checks the source.

## Personalize

Edit `src/data.js` to add your GitHub, LinkedIn, email (`mailto:you@example.com`), and Discord destinations. Empty destinations display a contact notice until you add them.

Replace `public/profile.png` with your preferred portrait. Project previews in `public/projects/` are illustrative SVG artwork; update the image paths and project descriptions in `src/data.js` with your real screenshots and details.

## Features

- Persistent dark/light theme preference
- Desktop navigation and collapsible mobile menu
- Responsive skills grid and project cards
- Horizontal desktop / vertical mobile journey timeline
- Project detail dialog, expandable skill details, and back-to-top link
- Keyboard focus states and reduced-motion support
