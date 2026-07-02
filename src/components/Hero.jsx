import { useRef, useState } from 'react'

const IMG_BASE = import.meta.env.BASE_URL + 'images/'

export default function Hero() {
  const collageRef = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const el = collageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = (e.clientX - rect.left) / rect.width - 0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5
    setOffset({ x: relX, y: relY })
  }

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 })

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <div className="mx-auto max-w-7xl w-full px-6 md:px-10 grid md:grid-cols-2 gap-12 md:gap-8 items-center py-20 md:py-0">
        {/* Левая половина: оффер */}
        <div>
          <span className="eyebrow text-sm">SILK &amp; CLAY · салон красоты</span>
          <h1 className="mt-6 text-[2.7rem] leading-[1.1] sm:text-6xl md:text-[3.8rem] font-semibold tracking-tight text-ink">
            Место, где понимают ваши желания и подчеркивают{' '}
            <span className="text-caramel-dark relative">индивидуальность</span>
          </h1>
          <p className="mt-7 text-xl text-ink/70 max-w-md">
            SILK &amp; CLAY. Салон комфорта и искренней заботы о вашей красоте.
          </p>

          <button
            onClick={scrollToBooking}
            className="hoverscale mt-10 inline-flex items-center gap-3 bg-graphite text-cream px-10 py-5 rounded-pill text-base font-medium tracking-wide hover:bg-ink transition-colors duration-300"
          >
            Записаться
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="mt-7 flex items-center gap-3 text-base text-ink/60">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-caramel opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-caramel-dark"></span>
            </span>
            <span>Свободные места на сегодня: Маникюр (13:00), Стрижка (16:30)</span>
          </div>
        </div>

        {/* Правая половина: коллаж с параллаксом */}
        <div
          ref={collageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative h-[480px] sm:h-[560px] md:h-[640px] select-none"
        >
          <div
            className="absolute top-0 left-4 sm:left-10 w-[62%] h-[68%] rounded-soft overflow-hidden shadow-xl transition-transform duration-300 ease-out"
            style={{ transform: `translate3d(${offset.x * -18}px, ${offset.y * -18}px, 0)` }}
          >
            <img
              src={`${IMG_BASE}hero-cutting.jpg`}
              alt="Мастер аккуратно стрижёт волосы клиентке в спокойной атмосфере салона"
              className="w-full h-full object-cover"
            />
          </div>

          <div
            className="absolute bottom-0 right-2 sm:right-6 w-[52%] h-[52%] rounded-soft overflow-hidden shadow-xl transition-transform duration-300 ease-out"
            style={{ transform: `translate3d(${offset.x * 26}px, ${offset.y * 26}px, 0)` }}
          >
            <img
              src={`${IMG_BASE}hero-manicure.jpg`}
              alt="Крупный план маникюра — аккуратные руки мастера за работой"
              className="w-full h-full object-cover"
            />
          </div>

          <div
            className="absolute top-10 right-0 w-[38%] h-[34%] rounded-soft overflow-hidden shadow-xl transition-transform duration-300 ease-out hidden sm:block"
            style={{ transform: `translate3d(${offset.x * 34}px, ${offset.y * 34}px, 0)` }}
          >
            <img
              src={`${IMG_BASE}hero-detail.jpg`}
              alt="Деталь интерьера салона — текстильные полотенца и керамическая посуда"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute -z-10 inset-0 bg-caramel/20 rounded-soft blur-3xl" />
        </div>
      </div>
    </section>
  )
}
