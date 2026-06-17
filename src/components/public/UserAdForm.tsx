'use client'

import { ImagePlus, Save, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { initialCategories } from '@/data/categories'
import type { Ad } from '@/types'

type UserAdFormData = {
  title: string
  category: string
  price: number
  city: string
  description: string
  phone: string
  imageUrl?: string
}

const emptyForm: UserAdFormData = {
  title: '',
  category: 'Электроника',
  price: 0,
  city: '',
  description: '',
  phone: '',
  imageUrl: ''
}

type Props = {
  initial?: Ad | null
  phone: string
  onSubmit: (data: UserAdFormData) => void
  onCancel: () => void
}

export function UserAdForm({ initial, phone, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<UserAdFormData>(emptyForm)

  useEffect(() => {
    if (initial) {
      setForm({
        title: initial.title,
        category: initial.category,
        price: initial.price,
        city: initial.city,
        description: initial.description,
        phone: initial.phone,
        imageUrl: initial.imageUrl || ''
      })
    } else {
      setForm({ ...emptyForm, phone })
    }
  }, [initial, phone])

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      setForm((current) => ({ ...current, imageUrl: String(reader.result) }))
    }
    reader.readAsDataURL(file)
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!form.title.trim() || !form.city.trim() || !form.description.trim() || !form.phone.trim()) return
    onSubmit({ ...form, price: Number(form.price) })
  }

  return (
    <form onSubmit={handleSubmit} className="glass grid gap-4 rounded-[2rem] p-5 md:grid-cols-2">
      <div>
        <label className="mb-2 block text-sm font-black">Название объявления</label>
        <input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Например: Велосипед, ноутбук, услуга" />
      </div>
      <div>
        <label className="mb-2 block text-sm font-black">Категория</label>
        <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          {initialCategories.map((category) => <option key={category.id}>{category.name}</option>)}
        </select>
      </div>
      <div>
        <label className="mb-2 block text-sm font-black">Цена</label>
        <input className="input" type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
      </div>
      <div>
        <label className="mb-2 block text-sm font-black">Город</label>
        <input className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Астана" />
      </div>
      <div>
        <label className="mb-2 block text-sm font-black">Телефон</label>
        <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+7 700 000 00 00" />
      </div>
      <div>
        <label className="mb-2 block text-sm font-black">Фото товара</label>
        <label className="flex cursor-pointer items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/60 px-4 py-3 text-sm font-black transition hover:border-indigo-400 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-900/60 dark:hover:bg-slate-800">
          <ImagePlus className="h-5 w-5 text-indigo-500" />
          Выбрать фото
          <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
        </label>
      </div>
      {form.imageUrl && (
        <div className="md:col-span-2">
          <div className="overflow-hidden rounded-[1.5rem] border border-slate-200 dark:border-slate-800">
            <img src={form.imageUrl} alt="Предпросмотр объявления" className="h-64 w-full object-cover" />
          </div>
          <button type="button" className="mt-3 rounded-2xl bg-rose-100 px-4 py-2 text-sm font-black text-rose-700 hover:bg-rose-200 dark:bg-rose-950 dark:text-rose-200" onClick={() => setForm({ ...form, imageUrl: '' })}>
            Убрать фото
          </button>
        </div>
      )}
      <div className="md:col-span-2">
        <label className="mb-2 block text-sm font-black">Описание</label>
        <textarea className="input min-h-28" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Опиши состояние, детали, условия продажи или услуги" />
      </div>
      <div className="rounded-3xl bg-indigo-50 p-4 text-sm font-bold text-indigo-700 md:col-span-2 dark:bg-indigo-950 dark:text-indigo-200">
        После отправки объявление попадёт на проверку. После одобрения оно появится в общем каталоге.
      </div>
      <div className="flex flex-wrap gap-3 md:col-span-2">
        <button className="btn-primary" type="submit"><Save className="h-4 w-4" /> Опубликовать</button>
        <button className="btn-soft" type="button" onClick={onCancel}><X className="h-4 w-4" /> Отмена</button>
      </div>
    </form>
  )
}
