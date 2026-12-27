# Portafolio de José Antonio Vázquez Morán

Página personal en español (`/`) e inglés (`/en/`), hecha con Vue 3, Vite y Tailwind 4. Es estática: no usa servidor, base de datos ni cookies.

## Desarrollo

Se necesita Node 22.12 o superior.

```bash
npm install
npm run dev
npm run build
npm run preview
```

`npm run build` compila la página y deja en `dist/` el HTML completo de cada idioma.

## Dónde cambiar cada cosa

- Textos: `src/content/es.js` y `src/content/en.js`. Un cambio en un idioma se repite en el otro.
- Proyectos plegados: los que llevan `short` en esos archivos aparecen en la lista «Más proyectos».
- Correo y enlaces: `src/content/links.js`.
- Reglas de la demostración de permisos: `src/permissions.js`.
- Colores y tipografía: `src/style.css`.
- CV, foto e imagen para compartir: `public/`. El CV público no lleva teléfono.

## Publicación en Cloudflare Pages

- Comando de compilación: `npm run build`
- Carpeta de salida: `dist`
- Variable `SITE_URL`: solo si la dirección final no es `https://josemoran.pages.dev`.
