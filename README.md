# Portafolio de Juan Diego Lopez

Portafolio personal construido con React, Vite, Tailwind CSS y React Three Fiber.

## Requisitos

- Node.js
- npm

## Desarrollo

```powershell
npm install
npm run dev
```

Vite muestra en la terminal la dirección local para abrir el sitio.

## Compilación

```powershell
npm run build
npm run preview
```

## Archivos pendientes

Agrega las capturas de los proyectos en `public/projects/` con estos nombres.
Hasta entonces, las tarjetas muestran `public/projects/placeholder.svg`.

- `samuele-reposteria.png`
- `dreamer-translator.png`
- `portafolio-terminal.png`
- `clon-netflix.png`
- `hotel-eterna-primavera.png`

Agrega la hoja de vida como `public/Hoja-de-vida.pdf`; Vite la servirá en `/Hoja-de-vida.pdf`.

## EmailJS

La lógica de envío está en `src/components/Contact.jsx`. Copia `.env.example`
como `.env` y configura allí estas variables:

- `VITE_APP_EMAILJS_SERVICE_ID`
- `VITE_APP_EMAILJS_TEMPLATE_ID`
- `VITE_APP_EMAILJS_PUBLIC_KEY`

`.env` está excluido de Git. No publiques los valores de las credenciales.
