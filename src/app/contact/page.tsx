'use client'

import { Mail, MapPin, Send } from 'lucide-react'
import { PublicShell } from '@/components/public/PublicShell'
import { useMessageStore } from '@/store/useMessageStore'
import { useToastStore } from '@/store/useToastStore'
import { useState } from 'react'

export default function ContactPage() {
  const addMessage = useMessageStore((state) => state.addMessage)
  const showToast = useToastStore((state) => state.showToast)
  const [form, setForm] = useState({ name: '', email: '', text: '' })

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.text.trim()) {
      showToast('Заполни все поля формы', 'error')
      return
    }
    addMessage(form)
    setForm({ name: '', email: '', text: '' })
    showToast('Сообщение отправлено')
  }

  return (
    <PublicShell>
      <main className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
        <section className="glass rounded-[2.5rem] p-8">
          <p className="text-sm font-black uppercase tracking-[.2em] text-indigo-500">Контакты</p>
          <h1 className="mt-3 text-4xl font-black">Связаться с OXL</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-300">Напиши нам, если есть вопрос по публикации объявления, оплате, поиску или работе сервиса.</p>
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3 rounded-2xl bg-white/60 p-4 dark:bg-slate-900/60">
              <Mail className="h-5 w-5 text-indigo-500" /> support@oxl.kz
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white/60 p-4 dark:bg-slate-900/60">
              <MapPin className="h-5 w-5 text-indigo-500" /> Казахстан, онлайн-сервис
            </div>
          </div>
        </section>

        <form onSubmit={handleSubmit} className="glass rounded-[2.5rem] p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-black">Имя</label>
              <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Егор" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-black">Email</label>
              <input className="input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="mail@example.com" />
            </div>
          </div>
          <div className="mt-4">
            <label className="mb-2 block text-sm font-black">Сообщение</label>
            <textarea className="input min-h-40" value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} placeholder="Напиши сообщение..." />
          </div>
          <button className="btn-primary mt-5" type="submit">
            <Send className="h-4 w-4" /> Отправить
          </button>
        </form>
      </main>
    </PublicShell>
  )
}
