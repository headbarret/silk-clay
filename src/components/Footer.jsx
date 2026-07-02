export default function Footer() {
  return (
    <footer className="border-t border-ink/10 px-6 md:px-10 py-14">
      <div className="mx-auto max-w-7xl grid sm:grid-cols-2 md:grid-cols-4 gap-10">
        <div>
          <span className="text-xl font-semibold tracking-tight">SILK &amp; CLAY</span>
          <p className="mt-3 text-base text-ink/50 max-w-[220px]">
            Тихое место, где мастера слышат, а не просто стригут.
          </p>
        </div>

        <div>
          <span className="eyebrow">Адрес</span>
          <p className="mt-3 text-sm text-ink/70 leading-relaxed">
            ул. Тверская, 14, 2 этаж
            <br />
            5 минут пешком от метро «Пушкинская»
          </p>
        </div>

        <div>
          <span className="eyebrow">Время работы</span>
          <p className="mt-3 text-sm text-ink/70 leading-relaxed">
            Пн–Сб: 10:00 — 21:00
            <br />
            Вс: 11:00 — 19:00
          </p>
        </div>

        <div>
          <span className="eyebrow">Быстрые вопросы</span>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <a href="#" className="hoverscale w-fit text-ink/70 hover:text-caramel-dark transition-colors duration-300">
              Telegram
            </a>
            <a href="#" className="hoverscale w-fit text-ink/70 hover:text-caramel-dark transition-colors duration-300">
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl mt-12 pt-6 border-t border-ink/10 text-xs text-ink/40">
        © {new Date().getFullYear()} SILK &amp; CLAY. Все права защищены.
      </div>
    </footer>
  )
}
