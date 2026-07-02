import { useEffect, useState } from 'react'

const LINKS = [
  { href: '#services', label: 'Направления' },
  { href: '#masters', label: 'Мастера' },
  { href: '#gallery', label: 'Работы' },
  { href: '#promo', label: 'Акции' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream/85 backdrop-blur-md border-b border-ink/10' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 h-24 flex items-center justify-between">
        <a href="#top" className="text-xl font-semibold tracking-tight">
          SILK &amp; CLAY
        </a>

        <nav className="hidden md:flex items-center gap-9 text-base text-ink/70">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hoverscale hover:text-ink transition-colors duration-300">
              {l.label}
            </a>
          ))}
        </nav>

        <button
          onClick={scrollToBooking}
          className="hoverscale bg-graphite text-cream px-6 py-3 rounded-pill text-base font-medium hover:bg-caramel hover:text-ink transition-colors duration-300"
        >
          Записаться
        </button>
      </div>
    </header>
  )
}
