import type { LucideIcon } from 'lucide-react'

export function StatCard({ title, value, icon: Icon, note }: { title: string; value: string; icon: LucideIcon; note: string }) {
  return (
    <div className="glass rounded-[1.75rem] p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="rounded-2xl bg-indigo-100 p-3 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
          <Icon className="h-5 w-5" />
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">+12%</span>
      </div>
      <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{title}</p>
      <p className="mt-1 text-3xl font-black text-slate-950 dark:text-white">{value}</p>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{note}</p>
    </div>
  )
}
