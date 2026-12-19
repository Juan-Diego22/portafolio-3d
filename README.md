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

La lógica existente está en `src/components/Contact.jsx`. Allí se leen estas variables:

- `VITE_APP_EMAILJS_SERVICE_ID`
- `VITE_APP_EMAILJS_TEMPLATE_ID`
- `VITE_APP_EMAILJS_PUBLIC_KEY`

El archivo `.env` local contiene nombres antiguos con prefijo `REACT_APP_`, que Vite no expone. Además, el destinatario heredado sigue configurado en el payload de `Contact.jsx`; actualízalo antes de usar el formulario. No publiques los valores de las credenciales.
