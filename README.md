# PodoKaunis — sitio de demostración

Mockup de sitio web (Next.js App Router, TypeScript, Tailwind CSS 4, Framer Motion con `LazyMotion`) para PodoKaunis, podología en Intisuyo 258, San Miguel, Lima. Diseñado por [Bitanalitica.com](https://bitanalitica.com).

- Datos verificados en Google Maps: nombre, categoría (Podología), dirección, teléfono/WhatsApp, horario (todos los días 8:00–20:00) y mapa.
- Solo se presenta la categoría general de podología: no se listan tratamientos específicos. Sin precios, nombres de personal, calificaciones ni reseñas.
- Fotos de Pexels (ver [CREDITS.md](./CREDITS.md)).
- `NEXT_PUBLIC_SITE_URL` (opcional) define la URL canónica; por defecto `https://podokaunis-web.vercel.app`.

```bash
npm install
npm run dev     # desarrollo
npm run build && npm run start
```
