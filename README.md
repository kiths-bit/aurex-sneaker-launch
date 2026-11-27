# AUREX — A-X1 Premium Sneaker Launch

A responsive React + Vite product launch experience with a procedural 3D sneaker, orbit controls, live color/material customization, size selection, and a demo shopping bag.

## Run locally

1. Install Node.js (18+ recommended).
2. Extract this project.
3. Open the extracted `aurex-sneaker-launch` folder in VS Code.
4. Open the VS Code terminal and run:

```powershell
npm install
npm run dev
```

5. Open the local URL Vite prints (usually `http://localhost:5173`).

## Build for deployment

```powershell
npm run build
npm run preview
```

The production site is generated in `dist/`. Deploy that folder to Vercel, Netlify, or another static host.

## Interactions

- Drag the sneaker in the hero or configurator to rotate it.
- Choose a colorway and upper material to update the 3D model.
- Select a UK shoe size.
- Add to bag and change the demo quantity.

## Notes

- The sneaker is a stylized procedural 3D model built with Three.js geometry, not a scanned or manufacturer CAD asset.
- Checkout is a front-end demo and is not connected to a payment gateway or inventory.
- Google Fonts and the Drei environment preset may require an internet connection.
