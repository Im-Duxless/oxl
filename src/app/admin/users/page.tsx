import { Mail, Shield, UserRound } from 'lucide-react'
import { initialUsers } from '@/data/users'

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-black uppercase tracking-[.2em] text-indigo-500">Раздел</p>
        <h2 className="mt-2 text-3xl font-black">Пользователи</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {initialUsers.map((user) => (
          <div key={user.id} className="glass rounded-[2rem] p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="grid h-14 w-14 place-items-center rounded-3xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-200">
                <UserRound className="h-7 w-7" />
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-black ${user.status === 'online' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200' : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}>{user.status}</span>
            </div>
            <h3 className="text-xl font-black">{user.name}</h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><Mail className="h-4 w-4" /> {user.email}</p>
            <p className="mt-2 flex items-center gap-2 text-sm font-bold text-indigo-500"><Shield className="h-4 w-4" /> {user.role}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
