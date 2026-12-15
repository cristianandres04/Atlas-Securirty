# Atlas Security

La búsqueda del Atlas de la Seguridad de la Información.

Base de conocimiento personal: el mapa de la seguridad de la información, una bitácora de aprendizaje, guías, write-ups de laboratorios y proyectos. Hecha con [Astro Starlight](https://starlight.astro.build/).

## Estructura

```
src/content/docs/
├── index.mdx        Portada
├── mapa/            Mapa jerárquico de la seguridad de la información
├── bitacora/        Entradas con fecha: qué hice, qué falló, cómo lo resolví
├── guias/           Tutoriales limpios paso a paso
├── laboratorios/    Write-ups de plataformas autorizadas
└── proyectos/       Herramientas y montajes propios
plantillas/          Plantillas para copiar al crear contenido nuevo
src/assets/          Imágenes
```

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm install` | Instala las dependencias (solo la primera vez) |
| `npm run dev` | Abre la web en `http://localhost:4321/Atlas-Securirty/` y se recarga al guardar |
| `npm run build` | Genera la web final en `dist/` |

## Añadir contenido

1. Copia la plantilla que corresponda desde `plantillas/`.
2. Guárdala en la carpeta de la sección, por ejemplo `src/content/docs/bitacora/2026-12-20-nmap.md`.
3. Aparece sola en el menú lateral.

## Publicación

Cada `git push` a `main` publica la web en GitHub Pages mediante `.github/workflows/deploy.yml`.
