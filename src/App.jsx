import Nav from './components/Nav'
import Hero from './components/Hero'
import BentoGrid from './components/BentoGrid'
import Masters from './components/Masters'
import Gallery from './components/Gallery'
import Promo from './components/Promo'
import BookingCTA from './components/BookingCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-cream text-ink">
      <Nav />
      <Hero />
      <BentoGrid />
      <Masters />
      <Gallery />
      <Promo />
      <BookingCTA />
      <Footer />
    </div>
  )
}
