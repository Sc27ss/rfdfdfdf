# Lúmine Next.js — Ready for Vercel

Este proyecto usa **Next.js 14 (App Router)** y está configurado con Tailwind CSS. Incluye un botón flotante de WhatsApp que abre `wa.me` con un mensaje prellenado.

## Archivos importantes
- `components/UserComponent.jsx` — tu componente subido (revísalo y adáptalo si hace falta).
- `components/config.js` — lee valores de `NEXT_PUBLIC_WHATSAPP_PHONE` y `NEXT_PUBLIC_WHATSAPP_MESSAGE` (variables de entorno). Si no existen, usa valores por defecto.
- `components/WhatsAppButton.jsx` — botón flotante.
- `app/page.jsx` y `app/layout.jsx` — estructura principal.
- `tailwind.config.cjs`, `postcss.config.cjs` — configuración Tailwind/PostCSS.

## Cómo probar localmente
1. Instalar Node 18+.
2. `npm install`
3. `npm run dev`
4. Abrir `http://localhost:3000`

## Despliegue en Vercel
1. Sube a GitHub.
2. Crea un proyecto en Vercel desde el repo.
3. En **Environment Variables** de Vercel añade (opcional):
   - `NEXT_PUBLIC_WHATSAPP_PHONE` = `573001234567` (ejemplo sin '+')
   - `NEXT_PUBLIC_WHATSAPP_MESSAGE` = `Hola, quisiera información.`
4. Vercel detecta Next automáticamente y ejecutará `next build`.

## Nota
- Cambia el número en variables de entorno por tu número real en formato internacional sin el signo `+` ni espacios. Ej: `573001234567`