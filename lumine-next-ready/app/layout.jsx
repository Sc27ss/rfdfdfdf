import './globals.css'

export const metadata = {
  title: 'Lúmine Academy',
  description: 'Proyecto listo para Vercel'
}

export default function RootLayout({ children }){
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}