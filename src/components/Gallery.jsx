import { useRef, useState } from 'react'
import { useReveal } from '../hooks/useReveal'

const IMG_BASE = import.meta.env.BASE_URL + 'images/'

function BeforeAfterSlider({ before, after, alt, caption }) {
  const containerRef = useRef(null)
  const [pos, setPos] = useState(50)
  const dragging = useRef(false)

  const updatePos = (clientX) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(100, Math.max(0, pct)))
  }

  return (
    <div>
      <div
        ref={containerRef}
        className="relative h-[480px] rounded-soft overflow-hidden select-none cursor-ew-resize"
        onMouseDown={() => (dragging.current = true)}
        onMouseUp={() => (dragging.current = false)}
        onMouseLeave={() => (dragging.current = false)}
        onMouseMove={(e) => dragging.current && updatePos(e.clientX)}
        onTouchStart={() => (dragging.current = true)}
        onTouchEnd={() => (dragging.current = false)}
        onTouchMove={(e) => updatePos(e.touches[0].clientX)}
      >
        <img
          src={`${IMG_BASE}${after}`}
          alt={`После: ${alt}`}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${pos}%` }}
        >
          <img
            src={`${IMG_BASE}${before}`}
            alt={`До: ${alt}`}
            className="h-full object-cover max-w-none"
            style={{ width: `${10000 / Math.max(pos, 0.1)}%` }}
            draggable={false}
          />
        </div>

        <div
          className="absolute top-0 bottom-0 w-[2px] bg-cream/90"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-cream shadow-lg flex items-center justify-center transition-transform duration-300 ease-out hover:scale-110 active:scale-95">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M5 3L1 8L5 13M11 3L15 8L11 13" stroke="#1A1A1A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <span className="absolute top-4 left-4 text-sm font-medium bg-ink/60 text-cream px-3 py-1.5 rounded-pill backdrop-blur-sm">До</span>
        <span className="absolute top-4 right-4 text-sm font-medium bg-caramel text-ink px-3 py-1.5 rounded-pill">После</span>
      </div>
      <p className="mt-4 text-base text-ink/60">{caption}</p>
    </div>
  )
}

const NAIL_TILES = [
  { image: 'gallery-nail-1.jpg', alt: 'Маникюр с втиркой и минималистичным дизайном' },
  { image: 'gallery-nail-2.jpg', alt: 'Макро-фото аккуратного однотонного маникюра' },
  { image: 'gallery-nail-3.jpg', alt: 'Дизайн ногтей с тонкими графичными линиями' },
  { image: 'gallery-nail-4.jpg', alt: 'Педикюр с нежным пастельным покрытием' },
]

export default function Gallery() {
  const [ref, visible] = useReveal()

  return (
    <section id="gallery" className="py-16 md:py-20 px-6 md:px-10 border-t border-ink/10">
      <div className="mx-auto max-w-7xl">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} max-w-xl`}>
          <span className="eyebrow text-sm">Результаты работы</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">
            Смотри, не только читай
          </h2>
        </div>

        <div className="mt-10 grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <BeforeAfterSlider
              before="gallery-before.jpg"
              after="gallery-after.jpg"
              alt="Каре и тонирование в холодный блонд"
              caption="Каре + тонирование в холодный блонд"
            />
          </div>

          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {NAIL_TILES.map((tile) => (
              <div key={tile.image} className="rounded-soft overflow-hidden h-[234px] group">
                <img
                  src={`${IMG_BASE}${tile.image}`}
                  alt={tile.alt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-silk group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-base text-ink/50 max-w-md">
          Бережное осветление + кератин — ещё одна работа из последних; полную ленту смотри в нашем Telegram.
        </p>
      </div>
    </section>
  )
}
