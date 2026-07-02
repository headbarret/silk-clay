import { useReveal } from '../hooks/useReveal'

const OFFERS = [
  {
    id: 'first-visit',
    title: 'Скидка 10% на первый визит',
    desc: 'Для новых клиентов — на любую услугу салона',
    icon: (
      <path d="M8 2L9.8 6.2L14 8L9.8 9.8L8 14L6.2 9.8L2 8L6.2 6.2L8 2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    ),
  },
  {
    id: 'combo',
    title: 'Комбо: Маникюр + Педикюр в 4 руки',
    desc: 'Экономия времени — оба мастера работают одновременно',
    icon: (
      <path d="M2 8C2 4.7 4.7 2 8 2C11.3 2 14 4.7 14 8C14 11.3 11.3 14 8 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    ),
  },
  {
    id: 'complex',
    title: 'Комплекс: Стрижка + Окрашивание + Уход',
    desc: 'По цене двух услуг — полное преображение за один визит',
    icon: (
      <path d="M2 14L6 4L8 9L10 4L14 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
]

export default function Promo() {
  const [ref, visible] = useReveal()

  return (
    <section id="promo" className="py-16 md:py-20 px-6 md:px-10 bg-graphite text-cream">
      <div className="mx-auto max-w-7xl">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} max-w-xl`}>
          <span className="eyebrow text-sm text-caramel">Комбо и акции</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">
            Приятные поводы прийти
          </h2>
        </div>

        <div className="mt-10 flex gap-5 overflow-x-auto overflow-y-hidden pb-4 pt-1 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-3 snap-x snap-mandatory">
          {OFFERS.map((o) => (
            <div
              key={o.id}
              className="snap-start flex-shrink-0 w-[280px] md:w-auto rounded-soft bg-cream/[0.06] border border-cream/15 p-9 transition-[background-color,border-color,transform] duration-300 ease-out hover:bg-cream/[0.1] hover:border-cream/25 hover:-translate-y-1"
            >
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-caramel/20 text-caramel">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                  {o.icon}
                </svg>
              </span>
              <h3 className="mt-6 text-xl font-semibold leading-snug">{o.title}</h3>
              <p className="mt-3 text-base text-cream/60 leading-relaxed">{o.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
