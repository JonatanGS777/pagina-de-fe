import { BookOpen, Check } from 'lucide-react'

// Página interna para comprobar en producción que la parte en React
// se compila y se publica. No aparece en el menú ni en Google (noindex).
export function BaseReact() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-6 px-6 py-16">
      <img src="/images/EMD.png" alt="Logo EMD" width={72} height={72} className="rounded-full" />
      <h1 className="text-3xl font-semibold">La base de React está lista</h1>
      <ul className="space-y-2 text-lg">
        <li className="flex items-center gap-2">
          <Check aria-hidden size={20} /> Esta página se hizo con React.
        </li>
        <li className="flex items-center gap-2">
          <Check aria-hidden size={20} /> Las páginas de siempre siguen igual.
        </li>
      </ul>
      <a href="/" className="inline-flex items-center gap-2 underline underline-offset-4">
        <BookOpen aria-hidden size={20} /> Volver a la portada
      </a>
    </main>
  )
}
