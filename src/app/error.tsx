'use client'

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center px-4">
      <div className="glass max-w-xl rounded-[2.5rem] p-10 text-center">
        <p className="text-7xl font-black gradient-text">500</p>
        <h1 className="mt-4 text-3xl font-black">Что-то пошло не так</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Это кастомная страница ошибки для UX-части проекта.</p>
        <button onClick={reset} className="btn-primary mt-7">Попробовать ещё раз</button>
      </div>
    </main>
  )
}
