import type { Family } from '../data/portfolio'

export default function FamilyCard({ family }: { family: Family }) {
    return (
        <div className="family-card">
            <h3>{family.name}</h3>
            <p>{family.area}</p>
        </div>
    )
}