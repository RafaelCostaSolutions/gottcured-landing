import FamilyCard from '../components/FamilyCard'
import { families } from '../data/portfolio'

export default function Portfolio() {
  return (
    <section>
      <h2>O jeito GottCured de resolver</h2>
      <p>Um portfólio. Uma só missão.</p>
      {families.map((family) => (
        <FamilyCard key={family.id} family={family} />
      ))}
    </section>
  )
}