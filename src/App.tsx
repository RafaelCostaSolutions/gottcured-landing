import Hero from './sections/Hero'
import Intro from './sections/Intro'
import Solution from './sections/Solution'
import Portfolio from './sections/Portfolio'
import {Header} from './components/Header'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Intro />
      <Solution />
      <Portfolio/>
      <WhatsAppButton />

    </>
  )
}

export default App
