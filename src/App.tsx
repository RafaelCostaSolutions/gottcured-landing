import FamilyCard from './components/FamilyCard'
import {families} from './data/families'
import Hero from './sections/Hero'

function App() {
  

  return (
    <>
      <Hero />
      {families.map((family) => (
        <FamilyCard key={family.name} family={family} />
      ))}
    </>)
}

export default App
