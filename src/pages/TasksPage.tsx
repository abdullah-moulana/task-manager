import { useEffect, useState } from 'react'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import { getTasks } from '../services/TaskService'
import { useTaskStore } from '../store/taskStore'

export default function TasksPage() {
  const tasks = useTaskStore((state) => state.tasks)
  const loaded = useTaskStore((state) => state.loaded)
  const setTasks = useTaskStore((state) => state.setTasks)
  const addTask = useTaskStore((state) => state.addTask)
  const updateTask = useTaskStore((state) => state.updateTask)
  const deleteTask = useTaskStore((state) => state.deleteTask)
  const toggleTask = useTaskStore((state) => state.toggleTask)

  const [loading, setLoading] = useState(!loaded)
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)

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
      <TaskForm onSave={addTask} />

      {tasks.length === 0 && <p>No tasks yet.</p>}
      <div className="task-list">
        {tasks.map((task) =>
          editingId === task.id ? (
            <TaskForm
              key={task.id}
              task={task}
              onSave={(updated) => {
                updateTask(updated)
                setEditingId(null)
              }}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <TaskCard
              key={task.id}
              title={task.title}
              dueDate={task.dueDate}
              priority={task.priority}
              done={task.done}
              onDelete={() => deleteTask(task.id)}
              onToggle={() => toggleTask(task.id)}
              onEdit={() => setEditingId(task.id)}
            />
          ),
        )}
      </div>
    </>
  )
}