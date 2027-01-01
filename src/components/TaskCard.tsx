interface TaskCardProps {
  title: string
  dueDate: string
  priority: string
  done: boolean
}

export default function TaskCard({ title, dueDate, priority, done }: TaskCardProps) {
  return (
    <article className="card">
      <h2>{title}</h2>
      <p>Due: {dueDate}</p>
      <p>Priority: {priority}</p>
      <p>{done ? 'Done' : 'Pending'}</p>
    </article>
  )
}