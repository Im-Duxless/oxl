import { Eye, HeartHandshake, Rocket, Smartphone } from 'lucide-react'
import { PublicShell } from '@/components/public/PublicShell'

export default function AboutPage() {
  return (
    <PublicShell>
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <section className="glass rounded-[2.5rem] p-8 sm:p-12">
          <p className="text-sm font-black uppercase tracking-[.2em] text-indigo-500">О сервисе</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-tight sm:text-5xl">OXL помогает быстро покупать, продавать и находить услуги рядом</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            OXL — локальная онлайн-доска объявлений для города. Здесь можно разместить товар, найти исполнителя, подобрать авто, недвижимость или работу без лишних сложностей.
          </p>
        </section>

        <section className="grid gap-5 py-12 md:grid-cols-2 lg:grid-cols-4">
          {[
            [Rocket, 'Быстрый старт', 'Создай объявление за пару минут и отправь его на публикацию.'],
            [Eye, 'Удобный каталог', 'Карточки, категории, поиск и понятная структура объявлений.'],
            [HeartHandshake, 'Прямая связь', 'В объявлении доступны контакты продавца и подробное описание.'],
            [Smartphone, 'С любого устройства', 'Интерфейс удобно открывается на компьютере и телефоне.']
          ].map(([Icon, title, text]) => {
            const Component = Icon as typeof Rocket
            return (
              <div key={String(title)} className="glass rounded-[2rem] p-6">
                <Component className="mb-5 h-8 w-8 text-indigo-500" />
                <h2 className="text-xl font-black">{String(title)}</h2>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{String(text)}</p>
              </div>
            )
          })}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="glass rounded-[2rem] p-8">
            <h2 className="text-2xl font-black">Почему удобно</h2>
            <ul className="mt-5 space-y-3 text-slate-600 dark:text-slate-300">
              <li>• объявления разделены по категориям;</li>
              <li>• есть быстрый поиск по каталогу;</li>
              <li>• пользователь управляет своими публикациями в личном кабинете;</li>
              <li>• можно добавить фото товара или услуги;</li>
              <li>• новые объявления проходят проверку перед публикацией;</li>
              <li>• сайт адаптирован под мобильные устройства.</li>
            </ul>
          </div>
          <div className="glass rounded-[2rem] p-8">
            <h2 className="text-2xl font-black">Как опубликовать объявление</h2>
            <div className="mt-5 space-y-4 text-slate-600 dark:text-slate-300">
              <p><span className="font-black text-slate-950 dark:text-white">1.</span> Войди в личный кабинет.</p>
              <p><span className="font-black text-slate-950 dark:text-white">2.</span> Заполни название, категорию, город, цену и описание.</p>
              <p><span className="font-black text-slate-950 dark:text-white">3.</span> Добавь фото товара и отправь объявление.</p>
              <p><span className="font-black text-slate-950 dark:text-white">4.</span> После проверки оно появится в общем каталоге.</p>
            </div>
          </div>
        </section>
      </main>
    </PublicShell>
  )
}
