# Mikki Lens Media Academy

Static multi-page website built with HTML5 and Tailwind CSS. No JavaScript is used.

## Setup

```powershell
npm install
npm run build
```

## Development

```powershell
npm run watch
```

Open `index.html` directly in a browser or serve the folder with a local static server.

## Tailwind build

Tailwind source: `src/input.css`  
Compiled production CSS: `css/styles.css`

The Tailwind CLI watches HTML files and the input stylesheet. Navigation includes a CSS-only mobile menu implemented with a checkbox and `peer` utilities.

## Placeholder integrations

- Login and enrolment actions are visual placeholders.
- Course search and filters are visual controls only.
- Newsletter and contact forms require an external form service or backend.
- Replace Unsplash placeholder photography with original Mikki Lens Media images before production launch.
