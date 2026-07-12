# Tortimaq — Demo de rediseño web

Plantilla-demo (frontend, sin backend real) para presentar internamente un
upgrade del sitio de Tortimaq: catálogo moderno, fichas técnicas y un visor
3D interactivo de maquinaria. Todos los datos son **mock** y están marcados
como editables.

## Stack

- React 18 + Vite
- React Router 6 (rutas: Home, Catálogo, Detalle de producto, Nosotros,
  Propuesta digital, Contacto)
- CSS Modules + variables CSS globales (`src/styles/variables.css`) como
  design tokens de marca — un solo lugar para ajustar colores/tipografías
- `@react-three/fiber` + `@react-three/drei` para el visor 3D
- `framer-motion` para micro-interacciones del Hero
- `lucide-react` para iconografía

### Por qué esta selección de librerías

- **Vite**: arranque y build instantáneos, ideal para una demo que se itera rápido.
- **React Router**: la app necesita rutas reales (catálogo, detalle, contacto);
  con Router queda lista para crecer a más páginas sin reestructurar nada.
- **CSS Modules**: aísla estilos por componente sin curva de aprendizaje de
  un preprocesador, y es trivial de mantener para alguien que no vive en
  frontend todo el día. Se decidió sobre Tailwind para que el sistema de
  diseño (colores, tipografía) viva explícito en un solo archivo de variables,
  fácil de entregar/explicar a la empresa.
- **react-three-fiber + drei**: es el estándar de facto para 3D declarativo en
  React; `OrbitControls` de drei da drag-to-orbit, zoom y auto-rotate sin
  código propio de control de cámara.
- **framer-motion**: entradas suaves del Hero sin escribir keyframes a mano.
- **lucide-react**: set de iconos ligero y consistente, sin depender de un
  ícono por SVG suelto.

## Estructura de carpetas

```
src/
  assets/                 # imágenes locales del proyecto (vacío en la demo)
  components/
    common/               # Nameplate (elemento de firma), SectionHeading
    layout/               # Navbar, Footer
    home/                 # Hero
    viewer3d/             # Viewer3D (canvas) + MachinePlaceholder (geometrías)
    product/              # ProductCard, ProductGrid, CategoryFilter, FichaTecnica
    contact/              # ContactForm
  data/                   # productos.js, categorias.js, empresa.js (mock, editable)
  pages/                  # una página por ruta
  routes/                 # AppRouter.jsx (definición de rutas)
  styles/                 # variables.css (tokens) + global.css (reset/utilidades)
  App.jsx
  main.jsx
```

## Cómo correr el proyecto

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # genera /dist listo para subir a hosting
npm run preview   # sirve /dist localmente para revisar el build
```

## Contenido editable (mock)

- `src/data/productos.js` — productos, fichas técnicas, beneficios, galería
- `src/data/categorias.js` — las 6 líneas de negocio
- `src/data/empresa.js` — teléfono, correo, ubicación, horario
- Imágenes: las rutas apuntan a `/assets/productos/...` y `/assets/categorias/...`.
  Si el archivo no existe, los `<img>` están preparados con `onError` para
  no romper el layout (se ocultan u opacan). Basta con colocar los archivos
  reales en `public/assets/...` con esos mismos nombres para que aparezcan.

## Visor 3D — de mock a modelo real

`components/viewer3d/MachinePlaceholder.jsx` arma geometrías primitivas
(cajas, cilindros) para sugerir la silueta de cada línea mientras no exista
un modelo real. Instrucciones de reemplazo, paso a paso, están documentadas
como comentario al inicio de ese archivo: exportar el ensamble desde
SolidWorks a `.glb`, colocarlo en `public/models/`, y sustituir el grupo de
geometrías por `useGLTF('/models/archivo.glb')` de `@react-three/drei`.
El resto del visor (cámara, luces, controles, auto-rotación) no cambia.

## Despliegue

- **cPanel**: correr `npm run build`, subir el contenido de `dist/` a la
  carpeta pública del subdominio/dominio (ya que `vite.config.js` usa
  `base: './'`, funciona también dentro de una subcarpeta).
- **GitHub + hosting estático** (Pages, Netlify, Vercel, etc.): conectar el
  repo y usar `npm run build` como build command, `dist` como output.

## Siguientes pasos sugeridos

1. Sustituir imágenes y textos mock por contenido real de producto.
2. Exportar 2–3 modelos `.glb` reales para las líneas insignia.
3. Conectar `ContactForm` a un endpoint de correo/CRM real.
4. Revisar con el equipo comercial la taxonomía final de categorías.
5. Definir dominio/subdominio y desplegar.
