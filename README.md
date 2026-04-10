# AWS Academy Cloud Developing Simulator

Proyecto front-end estatico con Vite + React, orientado a GitHub Pages.

## Scripts

- npm install
- npm run dev
- npm run build
- npm run preview

## Deploy en GitHub Pages

1. Ejecuta `npm run build`.
2. Publica la carpeta `dist/` en GitHub Pages (branch gh-pages o Pages desde Actions).
3. El proyecto usa rutas hash para evitar errores 404 en refresco.

## Arquitectura

- Datos desacoplados en `src/data`.
- Persistencia en `localStorage` desde `src/utils/storage.js`.
- Simuladores de laboratorios con validacion en cliente en `src/components/Labs/LabPlayer.jsx`.
- Teoria dinamica para principiantes en castellano desde `src/utils/courseHelpers.js`.
