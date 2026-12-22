import type { Family } from '../data/portfolio'

type FamilyCardProps = { family: Family }

export default function FamilyCard({ family }: FamilyCardProps) {
  return (
    <article className="group overflow-hidden rounded-[20px] border border-[#E5E5E5] bg-white">
      <div className="overflow-hidden">
        {family.image ? (
          <img
            src={family.image}
            alt={family.name}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="aspect-[16/10] w-full bg-[#F5F5F7]" />
        )}
      </div>
      <div className="p-6 sm:p-7">
        <h3 className="mt-2 text-[26px] font-bold tracking-tight text-[#111111]">
          {family.name}
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-[#555555]">
          {family.description}
        </p>
        <a
          href="#"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#111] px-5 py-3 text-sm font-medium text-white"
        >
          Conhecer o produto
        </a>
      </div>
    </article>
  )
}