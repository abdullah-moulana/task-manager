import { useEffect, useState } from 'react'
import AddTaskForm from '../components/AddTaskForm'
import TaskCard from '../components/TaskCard'
import { getTasks } from '../services/TaskService'
import { useTaskStore } from '../store/taskStore'

export default function TasksPage() {
  const tasks = useTaskStore((state) => state.tasks)
  const loaded = useTaskStore((state) => state.loaded)
  const setTasks = useTaskStore((state) => state.setTasks)
  const deleteTask = useTaskStore((state) => state.deleteTask)
  const toggleTask = useTaskStore((state) => state.toggleTask)

  const [loading, setLoading] = useState(!loaded)
  const [error, setError] = useState('')

  useEffect(() => {
    if (loaded) return

    getTasks()
      .then((data) => setTasks(data))
      .catch(() => setError('Could not load tasks'))
      .finally(() => setLoading(false))
  }, [loaded, setTasks])

  if (loading) return <p>Loading...</p>
  if (error) return <p role="alert">{error}</p>

  return (
    <>
      <h1>My Tasks</h1>
      <AddTaskForm />

      {tasks.length === 0 && <p>No tasks yet.</p>}
      <div className="task-list">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            title={task.title}
            dueDate={task.dueDate}
            priority={task.priority}
            done={task.done}
            onDelete={() => deleteTask(task.id)}
            onToggle={() => toggleTask(task.id)}
          />
        ))}
      </div>
    </>
  )
}