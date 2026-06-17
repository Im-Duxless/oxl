'use client'

import { useState } from 'react'
import { Edit3, Plus, Trash2 } from 'lucide-react'
import { initialCategories } from '@/data/categories'
import { useToastStore } from '@/store/useToastStore'
import type { Category } from '@/types'

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(initialCategories)
  const [name, setName] = useState('')
  const [editing, setEditing] = useState<Category | null>(null)
  const showToast = useToastStore((state) => state.showToast)

  function saveCategory(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim()) return
    if (editing) {
      setCategories((items) => items.map((item) => item.id === editing.id ? { ...item, name } : item))
      setEditing(null)
      showToast('Категория изменена')
    } else {
      setCategories((items) => [{ id: Date.now(), name, icon: '✨', count: 0, color: 'from-indigo-500 to-blue-400' }, ...items])
      showToast('Категория добавлена')
    }
    setName('')
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-black uppercase tracking-[.2em] text-indigo-500">Раздел</p>
        <h2 className="mt-2 text-3xl font-black">Категории</h2>
      </div>

      <form onSubmit={saveCategory} className="glass flex flex-col gap-3 rounded-[2rem] p-4 sm:flex-row">
        <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Название категории" />
        <button className="btn-primary whitespace-nowrap" type="submit"><Plus className="h-4 w-4" /> {editing ? 'Сохранить' : 'Добавить'}</button>
      </form>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <div key={category.id} className="glass rounded-[2rem] p-5">
            <div className={`mb-5 grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br ${category.color} text-3xl`}>{category.icon}</div>
            <h3 className="text-xl font-black">{category.name}</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{category.count} объявлений</p>
            <div className="mt-5 flex gap-2">
              <button onClick={() => { setEditing(category); setName(category.name) }} className="btn-soft py-2"><Edit3 className="h-4 w-4" /> Изменить</button>
              <button onClick={() => { setCategories((items) => items.filter((item) => item.id !== category.id)); showToast('Категория удалена', 'info') }} className="rounded-2xl bg-rose-100 px-4 py-2 text-sm font-black text-rose-700 dark:bg-rose-950 dark:text-rose-200"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
