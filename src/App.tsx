import FamilyCard from './components/FamilyCard'
import {families} from './data/families'
import Hero from './sections/Hero'
import Intro from './sections/Intro'

function App() {
  

  return (
    <>
      <Hero />
      <Intro />
      {families.map((family) => (
        <FamilyCard key={family.name} family={family} />
      ))}
    </>)
}

export default App
