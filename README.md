# sanmiguel.dev

Portfolio de Alexis Sanmiguel. Astro 7, Tailwind CSS v4 y contenido en content collections.

## Desarrollo

```sh
pnpm install
pnpm dev
```

## Estructura

- `src/content/projects/*.md`: un archivo por proyecto (frontmatter tipado en `src/content.config.ts`).
- `src/data/`: datos del sitio, experiencia y skills.
- `src/assets/projects/`: imágenes de proyectos, optimizadas en build por `astro:assets`.
- `public/videos/`: videos de proyectos.

## Variables de entorno

Copia `.env.example` a `.env` y completa las credenciales de EmailJS para el formulario de contacto.
