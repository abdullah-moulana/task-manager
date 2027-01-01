import { useState } from 'react'
import type { SyntheticEvent } from 'react'
import type { Task } from '../types/task'

interface TaskFormProps {
  task?: Task
  onSave: (task: Task) => void
  onCancel?: () => void
}

export default function TaskForm({ task, onSave, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [dueDate, setDueDate] = useState(task?.dueDate ?? '')
  const [priority, setPriority] = useState(task?.priority ?? 'Medium')

  const today = new Date().toLocaleDateString('en-CA')
  const prefix = task ? `edit-${task.id}` : 'add'

  let titleError = ''
  if (title.trim() === '') titleError = 'Title is required'
  else if (title.trim().length < 3) titleError = 'Title needs at least 3 letters'
  else if (title.trim().length > 50) titleError = 'Title must be 50 letters or less'

  let dateError = ''
  if (dueDate === '') dateError = 'Due date is required'
  else if (dueDate < today && dueDate !== task?.dueDate) dateError = 'Due date cannot be in the past'

  const invalid = titleError !== '' || dateError !== ''

  function handleSubmit(event: SyntheticEvent) {
    event.preventDefault()
    if (invalid) return

    onSave({
      id: task?.id ?? Date.now(),
      title: title.trim(),
      dueDate,
      priority,
      done: task?.done ?? false,
    })

    if (!task) {
      setTitle('')
      setDueDate('')
      setPriority('Medium')
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label htmlFor={`${prefix}-title`}>Task title</label>
      <input id={`${prefix}-title`} value={title} onChange={(e) => setTitle(e.target.value)} />
      <small>{titleError}</small>

      <label htmlFor={`${prefix}-date`}>Due date</label>
      <input id={`${prefix}-date`} type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
      <small>{dateError}</small>

      <label htmlFor={`${prefix}-priority`}>Priority</label>
      <select id={`${prefix}-priority`} value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <button className="btn btn-primary" type="submit" disabled={invalid}>
        {task ? 'Save changes' : 'Add task'}
      </button>
      {onCancel && (
        <button className="btn btn-outline" type="button" onClick={onCancel}>Cancel</button>
      )}
    </form>
  )
}