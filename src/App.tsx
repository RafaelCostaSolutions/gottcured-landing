import FamilyCard from './components/FamilyCard'
import {families} from './data/families'
import Hero from './sections/Hero'
import Intro from './sections/Intro'
import Solution from './sections/Solution'

function App() {
  

  return (
    <>
      <Hero />
      <Intro />
      <Solution />
      {families.map((family) => (
        <FamilyCard key={family.name} family={family} />
      ))}
    </>)
}

export default App
