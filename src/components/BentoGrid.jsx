import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'

const IMG_BASE = import.meta.env.BASE_URL + 'images/'

const DIRECTIONS = [
  {
    id: 'hair',
    title: 'СТИЛИСТЫ ПО ВОЛОСАМ',
    image: 'bento-hair.jpg',
    alt: 'Мастер укладывает волосы клиентке феном перед зеркалом',
    services: [
      { name: 'Стрижка', price: '2000₽', time: '60 мин' },
      { name: 'Окрашивание', price: '4500₽', time: '120 мин' },
      { name: 'Тонирование', price: '3000₽', time: '90 мин' },
      { name: 'Укладка', price: '1500₽', time: '40 мин' },
    ],
  },
  {
    id: 'nails',
    title: 'NAIL-СЕРВИС',
    image: 'bento-nails.jpg',
    alt: 'Ряд аккуратно покрытых лаком ногтей после маникюра',
    services: [
      { name: 'Маникюр классический', price: '1800₽', time: '60 мин' },
      { name: 'Маникюр аппаратный', price: '2200₽', time: '60 мин' },
      { name: 'Педикюр', price: '2800₽', time: '75 мин' },
      { name: 'Дизайн ногтей', price: 'от 500₽', time: '' },
    ],
  },
  {
    id: 'brows',
    title: 'БРОВИ & МАКИЯЖ',
    image: 'bento-brows.jpg',
    alt: 'Мастер аккуратно корректирует форму бровей клиентке',
    services: [
      { name: 'Коррекция бровей', price: '1200₽', time: '30 мин' },
      { name: 'Окрашивание бровей', price: '1500₽', time: '40 мин' },
      { name: 'Дневной макияж', price: '3000₽', time: '50 мин' },
      { name: 'Вечерний макияж', price: '4500₽', time: '70 мин' },
    ],
  },
]

function DirectionCard({ direction }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="rounded-soft bg-white/60 border border-ink/10 overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left group"
        aria-expanded={open}
      >
        <div className="relative h-72 overflow-hidden">
          <img
            src={`${IMG_BASE}${direction.image}`}
            alt={direction.alt}
            className="w-full h-full object-cover transition-transform duration-500 ease-silk group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
        </div>
        <div className="flex items-center justify-between px-6 py-6">
          <h3 className="text-lg font-semibold tracking-wide">{direction.title}</h3>
          <span
            className={`flex-shrink-0 ml-4 flex items-center justify-center w-8 h-8 rounded-full border border-ink/20 transition-transform duration-400 ease-silk ${open ? 'rotate-45 bg-caramel border-caramel' : ''}`}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1V13M1 7H13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </span>
        </div>
      </button>

      <div
        className="grid transition-[grid-template-rows] duration-500 ease-silk"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <ul className="px-6 pb-6 divide-y divide-ink/10">
            {direction.services.map((s) => (
              <li key={s.name} className="flex items-center justify-between py-3.5 text-base">
                <span className="text-ink/80">{s.name}</span>
                <span className="text-ink/50 flex items-center gap-3">
                  {s.time && <span>{s.time}</span>}
                  <span className="font-semibold text-caramel-dark">{s.price}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function BentoGrid() {
  const [ref, visible] = useReveal()

  return (
    <section id="services" className="py-16 md:py-20 px-6 md:px-10 border-t border-ink/10">
      <div className="mx-auto max-w-7xl">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} max-w-xl`}>
          <span className="eyebrow text-sm">Направления</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">
            Три дела, которые мы делаем спокойно и хорошо
          </h2>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {DIRECTIONS.map((d) => (
            <DirectionCard key={d.id} direction={d} />
          ))}
        </div>
      </div>
    </section>
  )
}
