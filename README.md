# Portafolio de Andy Sánchez González

Página en React + Vite, sin backend.

- Textos, proyectos y contacto: `src/datos.js`
- Desarrollo: `npm install` y `npm run dev`
- Compilar: `npm run build` (genera `dist/`)
- CV público (sin cédula ni referencias): `npm run cv` lo regenera desde `src/datos.js`
- La carpeta `cv/` no se sube: tiene datos personales

## Publicar en GitHub Pages

1. Sube el proyecto a la rama `main` de un repositorio de GitHub.
2. En el repositorio: Settings > Pages > Source: **GitHub Actions**.
3. Cada push a `main` compila y publica (`.github/workflows/deploy.yml`).
