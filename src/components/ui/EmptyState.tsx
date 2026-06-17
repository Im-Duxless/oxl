export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="glass flex min-h-72 flex-col items-center justify-center rounded-[2rem] p-8 text-center">
      <div className="mb-4 text-6xl">🔎</div>
      <h3 className="text-2xl font-black text-slate-950 dark:text-white">{title}</h3>
      <p className="mt-2 max-w-md text-slate-600 dark:text-slate-300">{text}</p>
    </div>
  )
}
