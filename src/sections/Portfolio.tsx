import FamilyCard from '../components/FamilyCard'
import { families } from '../data/portfolio'

export default function Portfolio() {
  return (
    <section id="produtos" className="mx-auto max-w-[1160px] px-5 py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-[36px] font-bold tracking-tight text-[#111111] sm:text-[52px]">
            O jeito GottCured de resolver
          </h2>
        </div>
        <p className="max-w-[300px] text-[15px] leading-relaxed text-[#555555]">
          Um portfólio. Uma só missão.
        </p>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {families.map((family) => (
          <FamilyCard key={family.id} family={family} />
        ))}
      </div>
    </section>
  )
}