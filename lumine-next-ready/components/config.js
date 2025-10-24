// components/config.js
// Prefer environment variables (NEXT_PUBLIC_*). Defaults provided for quick testing.
const config = {
  WHATSAPP_PHONE: process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '573001234567',
  WHATSAPP_MESSAGE: process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE || 'Hola, te contacto desde la web.',
}
export default config