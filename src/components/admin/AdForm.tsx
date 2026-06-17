'use client'

import { useEffect, useState } from 'react'
import { ImagePlus, Save, X } from 'lucide-react'
import type { Ad, AdStatus } from '@/types'
import { initialCategories } from '@/data/categories'

type AdFormData = Omit<Ad, 'id' | 'createdAt'>

const defaultForm: AdFormData = {
  title: '',
  category: 'Электроника',
  price: 0,
  city: '',
  status: 'active' as AdStatus,
  description: '',
  seller: '',
  phone: '',
  badge: 'New',
  imageTone: 'from-indigo-600 via-blue-500 to-cyan-400',
  imageUrl: '',
  ownerId: 'admin'
}

type Props = {
  initial?: Ad | null
  onSubmit: (data: AdFormData) => void
  onCancel: () => void
}

function prepareForm(initial?: Ad | null): AdFormData {
  if (!initial) return defaultForm
  return {
    title: initial.title,
    category: initial.category,
    price: initial.price,
    city: initial.city,
    status: initial.status,
    description: initial.description,
    seller: initial.seller,
    phone: initial.phone,
    badge: initial.badge,
    imageTone: initial.imageTone,
    imageUrl: initial.imageUrl || '',
    ownerId: initial.ownerId
  }
}

export function AdForm({ initial, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<AdFormData>(() => prepareForm(initial))

  useEffect(() => {
    setForm(prepareForm(initial))
  }, [initial])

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
    if (!form.title.trim() || !form.city.trim() || !form.seller.trim()) return
    onSubmit({ ...form, price: Number(form.price) })
  }

  return (
    <form onSubmit={handleSubmit} className="glass mb-6 grid gap-4 rounded-[2rem] p-5 md:grid-cols-2">
      <div>
        <label className="mb-2 block text-sm font-black">Название</label>
        <input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Например: MacBook Air M2" />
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
        <label className="mb-2 block text-sm font-black">Продавец</label>
        <input className="input" value={form.seller} onChange={(e) => setForm({ ...form, seller: e.target.value })} placeholder="Имя продавца" />
      </div>
      <div>
        <label className="mb-2 block text-sm font-black">Телефон</label>
        <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+7 700 000 00 00" />
      </div>
      <div>
        <label className="mb-2 block text-sm font-black">Статус</label>
        <select className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as AdStatus })}>
          <option value="active">Опубликовано</option>
          <option value="moderation">На проверке</option>
          <option value="archived">Архив</option>
        </select>
      </div>
      <div>
        <label className="mb-2 block text-sm font-black">Бейдж</label>
        <input className="input" value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} placeholder="New" />
      </div>
      <div>
        <label className="mb-2 block text-sm font-black">Owner ID</label>
        <input className="input" value={form.ownerId} onChange={(e) => setForm({ ...form, ownerId: e.target.value })} placeholder="admin / user" />
      </div>
      <div>
        <label className="mb-2 block text-sm font-black">Фото</label>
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
        <textarea className="input min-h-28" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Краткое описание объявления" />
      </div>
      <div className="flex flex-wrap gap-3 md:col-span-2">
        <button className="btn-primary" type="submit"><Save className="h-4 w-4" /> Сохранить</button>
        <button className="btn-soft" type="button" onClick={onCancel}><X className="h-4 w-4" /> Отмена</button>
      </div>
    </form>
  )
}
