import { useState } from 'react'
import type { SyntheticEvent } from 'react'
import { useTaskStore } from '../store/taskStore'

export default function AddTaskForm() {
  const addTask = useTaskStore((state) => state.addTask)
  const [title, setTitle] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [priority, setPriority] = useState('Medium')

  const today = new Date().toLocaleDateString('en-CA')

  let titleError = ''
  if (title.trim() === '') titleError = 'Title is required'
  else if (title.trim().length < 3) titleError = 'Title needs at least 3 letters'
  else if (title.trim().length > 50) titleError = 'Title must be 50 letters or less'

  let dateError = ''
  if (dueDate === '') dateError = 'Due date is required'
  else if (dueDate < today) dateError = 'Due date cannot be in the past'

  const invalid = titleError !== '' || dateError !== ''

  function handleSubmit(event: SyntheticEvent) {
    event.preventDefault()
    if (invalid) return

    addTask({ id: Date.now(), title: title.trim(), dueDate, priority, done: false })
    setTitle('')
    setDueDate('')
    setPriority('Medium')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label htmlFor="title">Task title</label>
      <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <small>{titleError}</small>

      <label htmlFor="dueDate">Due date</label>
      <input id="dueDate" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
      <small>{dateError}</small>

      <label htmlFor="priority">Priority</label>
      <select id="priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <button className="btn btn-primary" type="submit" disabled={invalid}>Add task</button>
    </form>
  )
}