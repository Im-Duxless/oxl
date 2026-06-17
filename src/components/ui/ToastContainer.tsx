'use client'

import { CheckCircle2, Info, X, XCircle } from 'lucide-react'
import { useToastStore } from '@/store/useToastStore'

const icons = {
  success: CheckCircle2,
  error: XCircle,
  info: Info
}

export function ToastContainer() {
  const toasts = useToastStore((state) => state.toasts)
  const removeToast = useToastStore((state) => state.removeToast)

  return (
    <div className="fixed right-4 top-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
      {toasts.map((toast) => {
        const Icon = icons[toast.type]
        return (
          <div key={toast.id} className="glass flex items-center gap-3 rounded-2xl p-4 text-sm animate-fadeUp">
            <Icon className="h-5 w-5 text-indigo-500" />
            <span className="flex-1 font-semibold">{toast.text}</span>
            <button aria-label="Закрыть" onClick={() => removeToast(toast.id)} className="rounded-full p-1 hover:bg-slate-100 dark:hover:bg-slate-800">
              <X className="h-4 w-4" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
