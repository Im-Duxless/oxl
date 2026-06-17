'use client'

import { CheckCheck, MailOpen, Trash2 } from 'lucide-react'
import { useMessageStore } from '@/store/useMessageStore'
import { useToastStore } from '@/store/useToastStore'

export default function MessagesPage() {
  const messages = useMessageStore((state) => state.messages)
  const toggleRead = useMessageStore((state) => state.toggleRead)
  const deleteMessage = useMessageStore((state) => state.deleteMessage)
  const showToast = useToastStore((state) => state.showToast)

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-black uppercase tracking-[.2em] text-indigo-500">Раздел</p>
        <h2 className="mt-2 text-3xl font-black">Сообщения</h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">Сюда попадают заявки с формы обратной связи.</p>
      </div>

      <div className="grid gap-4">
        {messages.map((message) => (
          <article key={message.id} className="glass rounded-[2rem] p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-black">{message.name}</h3>
                  <span className={`rounded-full px-3 py-1 text-xs font-black ${message.read ? 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200' : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-200'}`}>
                    {message.read ? 'прочитано' : 'новое'}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{message.email} • {message.createdAt}</p>
                <p className="mt-4 text-slate-700 dark:text-slate-200">{message.text}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { toggleRead(message.id); showToast('Статус сообщения изменён') }} className="btn-soft py-2">
                  {message.read ? <MailOpen className="h-4 w-4" /> : <CheckCheck className="h-4 w-4" />} Статус
                </button>
                <button onClick={() => { deleteMessage(message.id); showToast('Сообщение удалено', 'info') }} className="rounded-2xl bg-rose-100 px-4 py-2 text-sm font-black text-rose-700 dark:bg-rose-950 dark:text-rose-200">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
