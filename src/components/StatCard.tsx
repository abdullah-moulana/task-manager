interface StatCardProps {
  label: string
  value: number
}

export default function StatCard({ label, value }: StatCardProps) {
  return (
    <article className="card stat">
      <h2>{value}</h2>
      <p>{label}</p>
    </article>
  )
}