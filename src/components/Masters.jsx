import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'

const IMG_BASE = import.meta.env.BASE_URL + 'images/'

const MASTERS = [
  {
    id: 'anna',
    name: 'Анна',
    role: 'Мастер по сложным окрашиваниям',
    years: '9 лет опыта',
    tags: 'Блонд, колористика, бережное осветление',
    image: 'master-anna.jpg',
    alt: 'Портрет мастера Анны в интерьере салона',
  },
  {
    id: 'sveta',
    name: 'Света',
    role: 'Топ-мастер ногтевого сервиса',
    years: '7 лет опыта',
    tags: 'Наращивание, дизайн, здоровье ногтей',
    image: 'master-sveta.jpg',
    alt: 'Портрет мастера Светы за рабочим столом с инструментами для маникюра',
  },
  {
    id: 'lena',
    name: 'Лена',
    role: 'Стилист-универсал',
    years: '6 лет опыта',
    tags: 'Каре, фейды, мужские стрижки, укладки',
    image: 'master-lena.jpg',
    alt: 'Портрет мастера Лены с ножницами и расчёской в руках',
  },
]

export default function Masters() {
  const [ref, visible] = useReveal()
  const [hovered, setHovered] = useState(null)

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="masters" className="py-16 md:py-20 px-6 md:px-10 bg-cream border-t border-ink/10">
      <div className="mx-auto max-w-7xl">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} max-w-xl`}>
          <span className="eyebrow text-sm">Команда</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">Наши мастера</h2>
        </div>

        <div
          className="mt-10 flex gap-6 overflow-x-auto overflow-y-hidden pb-4 -mx-6 px-6 md:mx-0 md:px-0 snap-x snap-mandatory"
          onMouseLeave={() => setHovered(null)}
        >
          {MASTERS.map((m) => {
            const isDimmed = hovered && hovered !== m.id
            return (
              <div
                key={m.id}
                onMouseEnter={() => setHovered(m.id)}
                className={`snap-start flex-shrink-0 w-[300px] sm:w-[360px] rounded-soft overflow-hidden bg-white transition-all duration-500 ease-silk ${
                  hovered === m.id ? 'scale-[1.06] shadow-2xl z-10' : 'scale-100'
                } ${isDimmed ? 'opacity-50 saturate-50' : 'opacity-100'}`}
              >
                <div className="h-96 overflow-hidden">
                  <img
                    src={`${IMG_BASE}${m.image}`}
                    alt={m.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-7">
                  <h3 className="text-xl font-semibold">{m.name}</h3>
                  <p className="mt-1 text-base text-caramel-dark font-medium">{m.role}</p>
                  <p className="mt-2 text-sm text-ink/50">{m.years}</p>
                  <p className="mt-3 text-base text-ink/70 leading-relaxed">{m.tags}</p>
                  <button
                    onClick={scrollToBooking}
                    className="hoverscale mt-6 w-full border border-ink/15 rounded-pill py-3 text-base font-medium hover:bg-graphite hover:text-cream hover:border-graphite transition-colors duration-300"
                  >
                    Выбрать мастера
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
