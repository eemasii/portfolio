# Portfolio — Máximo Velázquez

React + Vite + Tailwind CSS.

```bash
npm install
npm run dev     # desarrollo
npm run build   # producción (dist/)
```

## Personalización
- **Datos, proyectos y stack:** `src/data.js`
- **WhatsApp / Formspree:** variables `VITE_WHATSAPP_NUMBER` y `VITE_FORMSPREE_ENDPOINT` (ver `.env.example`; en Vercel cargarlas en *Settings → Environment Variables*). Sin endpoint, el formulario usa `mailto:`.
- **CV:** colocar `public/cv-maximo-velazquez.pdf`.
- **Capturas:** colocar en `public/images/` y completar el campo `image` de cada proyecto en `src/data.js` (16:9 recomendado).
- **Open Graph:** `public/images/og-image.png` (1200×630).

## Deploy en Vercel
Importar el repo en Vercel → preset **Vite** detectado automáticamente → Deploy.
