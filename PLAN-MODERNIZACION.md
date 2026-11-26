# Plan de modernización del portfolio

> Este archivo es nuestra hoja de ruta. Cada punto se marca a medida que avanzamos.

## Parte 1 — Quick wins (completada)

- [x] Corregir los demos de Encriptador y Ahorcado (404).
- [x] Actualizar todos los links de GitHub al usuario SilviaGiardini.
- [x] Corregir el icono de WhatsApp, que apuntaba a LinkedIn.
- [x] Agregar GitHub al hero.
- [x] Eliminar los `id="portfolio"` duplicados.
- [x] Corregir `#home` y la navegación del navbar.
- [x] Corregir `class` → `className` y los títulos de los iconos.
- [x] Ordenar la jerarquía de títulos (`h5` → `h3`).
- [x] Agregar `<main>` y foco visible.
- [x] Corregir el año del footer y los iconos de contacto.
- [x] Agregar metadatos SEO, Open Graph y Twitter Card.
- [x] Agregar `robots.txt`, `sitemap.xml` y manifest.
- [x] Generar iconos 192/512 y la imagen para compartir.
- [x] Verificar los 16 links externos.
- [x] Medir con Lighthouse: accesibilidad 96, best practices 100, SEO 100.

## Parte 2 — Contenido y datos

- [ ] Reescribir el hero con una propuesta clara (sin "sin experiencia laboral").
- [ ] Reescribir "Sobre mí" en 2-3 párrafos, con la historia docente → desarrollo.
- [ ] Crear `src/data/profile.js` con los datos personales y redes.
- [ ] Crear `src/data/projects.js` con los proyectos actuales.
- [ ] Crear `src/data/skills.js` con las tecnologías agrupadas.
- [ ] Unificar las tarjetas de proyectos en un solo componente `ProjectCard`.
- [ ] Unificar el idioma del sitio (español).
- [ ] Agregar el CV en PDF (cuando esté disponible).
- [ ] Confirmar el email correcto.
- [ ] Agregar WhatsApp (cuando esté el número).
- [ ] Revisar los textos de cada proyecto: problema, solución y stack.

## Parte 3 — Performance

- [ ] Descargar los 6 GIFs de Giphy y guardarlos en el repo.
- [ ] Convertir los GIFs a video (MP4/WebM) o WebP optimizado.
- [ ] Agregar `loading="lazy"` y dimensiones a las imágenes.
- [ ] Optimizar la foto del header (WebP/AVIF + srcset).
- [ ] Eliminar librerías y dependencias sin usar.
- [ ] Unificar los iconos en una sola librería.
- [ ] Medir el peso antes y después.

## Parte 4 — Rediseño y accesibilidad

- [ ] Definir la paleta y los tokens de diseño.
- [ ] Elegir tipografías con carácter (título y texto).
- [ ] Rediseñar el hero.
- [ ] Rediseñar la grilla de proyectos.
- [ ] Rediseñar las habilidades por categorías.
- [ ] Agregar una línea de tiempo de trayectoria.
- [ ] Corregir el contraste (mínimo 4.5:1).
- [ ] Revisar responsive en mobile, tablet y desktop.
- [ ] Agregar microinteracciones con `prefers-reduced-motion`.
- [ ] Reemplazar la imagen OG provisional por la definitiva.

## Parte 5 — Proyectos nuevos y extras

- [ ] Agregar los proyectos 2025-2026.
- [ ] Curar los mejores 6-8 proyectos.
- [ ] Agregar filtros por tecnología.
- [ ] Agregar casos de estudio (problema, solución, aprendizajes).
- [ ] Agregar un formulario de contacto (Netlify Forms).
- [ ] Agregar analytics (Plausible o Umami).
- [ ] Agregar un chequeo automático de links en CI.
- [ ] Migrar de CRA a Vite + React (o Astro).
- [ ] Configurar deploy y verificar el sitio publicado.

## Decisiones pendientes

- [ ] Email correcto: `giardinisil@gmail.com` o `silviam.giardini@gmail.com`.
- [ ] Número de WhatsApp.
- [ ] CV en PDF.
- [ ] ¿Mantenemos la identidad oscura + dorada o probamos otra?
- [ ] ¿Vite + React o Astro?
