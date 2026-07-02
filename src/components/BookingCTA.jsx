import { useReveal } from '../hooks/useReveal'

export default function BookingCTA() {
  const [ref, visible] = useReveal()

  return (
    <section id="booking" className="py-16 md:py-24 px-6 md:px-10 border-t border-ink/10">
      <div
        ref={ref}
        className={`reveal ${visible ? 'is-visible' : ''} mx-auto max-w-4xl text-center`}
      >
        <span className="eyebrow text-sm">Онлайн-запись</span>
        <h2 className="mt-4 text-4xl md:text-[3rem] font-semibold tracking-tight leading-tight">
          Выбери время — мы позаботимся об остальном
        </h2>
        <p className="mt-5 text-lg text-ink/60 max-w-md mx-auto">
          Запись занимает меньше минуты. Подтверждение придёт в Telegram или WhatsApp.
        </p>

        <a
          href="https://dikidi.ru"
          target="_blank"
          rel="noopener noreferrer"
          className="hoverscale group mt-10 inline-flex items-center gap-3 bg-graphite text-cream px-12 py-6 rounded-pill text-lg font-medium hover:bg-caramel hover:text-ink transition-colors duration-300"
        >
          Записаться через DIKIDI
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
            <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  )
}
