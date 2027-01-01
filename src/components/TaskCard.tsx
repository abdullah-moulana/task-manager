import { useState } from 'react'

interface TaskCardProps {
  title: string
  dueDate: string
  priority: string
  done: boolean
  onDelete: () => void
  onToggle: () => void
  onEdit: () => void
}

export default function TaskCard({ title, dueDate, priority, done, onDelete, onToggle, onEdit }: TaskCardProps) {
  const [confirming, setConfirming] = useState(false)

  return (
    <article className="card">
      <h2>{title}</h2>
      <p>Due: {dueDate}</p>
      <p>Priority: {priority}</p>
      <p>{done ? 'Done' : 'Pending'}</p>

      {confirming ? (
        <>
          <p>Delete "{title}"?</p>
          <button className="btn btn-primary" onClick={onDelete}>Yes, delete</button>{' '}
          <button className="btn btn-outline" onClick={() => setConfirming(false)}>Cancel</button>
        </>
      ) : (
        <>
          <button className="btn btn-primary" onClick={onToggle}>
            {done ? 'Undo' : 'Mark done'}
          </button>{' '}
          <button className="btn btn-outline" onClick={onEdit}>Edit</button>{' '}
          <button className="btn btn-outline" onClick={() => setConfirming(true)}>Delete</button>
        </>
      )}
    </article>
  )
}