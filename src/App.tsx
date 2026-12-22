import Header from './components/Header'
import WhatsAppButton from './components/WhatsAppButton'
import Hero from './sections/Hero'
import Intro from './sections/Intro'
import Solution from './sections/Solution'
import Portfolio from './sections/Portfolio'
import WhatsAppSection from './sections/WhatsAppSection'
import Science from './sections/Science'
import Footer from './sections/Footer'

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <Intro />
      <Solution />
      <Portfolio />
      <WhatsAppSection />
      <Science />
      <Footer />
      <WhatsAppButton />
    </>
  )
}