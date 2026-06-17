import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 dark:border-slate-800">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-2xl font-black">OXL</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Онлайн-доска объявлений с современным интерфейсом.</p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm font-bold text-slate-600 dark:text-slate-300">
          <Link href="/ads" className="hover:text-indigo-500">Каталог</Link>
          <Link href="/about" className="hover:text-indigo-500">О сервисе</Link>
          <Link href="/contact" className="hover:text-indigo-500">Контакты</Link>
        </div>
      </div>
    </footer>
  )
}
