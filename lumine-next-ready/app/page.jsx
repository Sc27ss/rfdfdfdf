import UserComponent from '../components/UserComponent'
import WhatsAppButton from '../components/WhatsAppButton'

export default function Home(){
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Lúmine Academy - Next.js</h1>
          <nav className="text-sm text-slate-600">Listo para Vercel</nav>
        </div>
      </header>

      <section className="max-w-4xl mx-auto p-6 mt-6 bg-white rounded-lg shadow">
        <h2 className="text-lg font-medium mb-4">Tu componente</h2>
        <UserComponent />
      </section>

      <footer className="max-w-4xl mx-auto p-4 text-center text-sm text-slate-500">
        Revisa <code>components/config.js</code> para cambiar el número de WhatsApp o usa variables de entorno.
      </footer>

      <WhatsAppButton />
    </main>
  )
}