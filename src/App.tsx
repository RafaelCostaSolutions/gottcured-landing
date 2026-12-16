import FamilyCard from './components/FamilyCard'
import { families } from './data/portfolio'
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
        <FamilyCard key={family.id} family={family} />
      ))}
    </>)
}

export default App
