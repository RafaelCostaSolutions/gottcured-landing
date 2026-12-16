import FamilyCard from './components/FamilyCard'
import {families} from './data/families'

function App() {
  

  return (
    <>
      {families.map((family) => (
        <FamilyCard key={family.name} family={family} />
      ))}
    </>)
}

export default App
