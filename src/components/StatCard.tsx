interface StatCardProps {
  color: string
  icon: string
  label: string
  value: number
}

export default function StatCard({ color, icon, label, value }: StatCardProps) {
  return (
    <article className={`card stat ${color}`}>
      <span className="stat-icon" aria-hidden="true">{icon}</span>
      <div>
        <h2>{value}</h2>
        <p>{label}</p>
      </div>
    </article>
  )
}