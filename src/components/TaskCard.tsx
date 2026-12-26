interface TaskCardProps {
  title: string
}

export default function TaskCard({ title }: TaskCardProps) {
  return (
    <article>
      <h2>{title}</h2>
    </article>
  )
}