import { Link } from 'react-router-dom'
import StatCard from '../components/StatCard'
import { useTasks } from '../hooks/useTasks'


const steps = [
  { id: 1, title: 'Add a task', text: 'Write what you need to do.' },
  { id: 2, title: 'Track it', text: 'See what is still pending.' },
  { id: 3, title: 'Finish it', text: 'Mark it done or delete it.' },
]

export default function HomePage() {
  const { tasks, loading, error } = useTasks()

  const doneCount = tasks.filter((task) => task.done).length
  const pendingTasks = tasks.filter((task) => !task.done)
  const nextTasks = pendingTasks.slice(0, 3)

  let percent = 0
  if (tasks.length > 0) {
    percent = Math.round((doneCount / tasks.length) * 100)
  }

  return (
    <>
      <section className="home-top">
        <div>
          <h1>
            Manage your tasks <br />
            <span>easily</span>
          </h1>
          <p>Add, track and finish your tasks in one place.</p>
          <Link to="/tasks" className="btn btn-primary">View My Tasks</Link>
        </div>

        <img src={`${import.meta.env.BASE_URL}clipboard.webp`} alt="" width="626" height="626" />

        <div className="home-progress">
          <h2>Your progress: {percent}%</h2>
          <div className="home-bar">
            <div style={{ width: percent + '%' }}></div>
          </div>
          <p>{doneCount} of {tasks.length} tasks done</p>

          {loading && <p>Loading...</p>}
          {error && <p role="alert">{error}</p>}

          <ul>
            {nextTasks.map((task) => (
              <li key={task.id}>
                <div>
                  <strong>{task.title}</strong>
                  <br />
                  Due {task.dueDate}
                </div>
                <span>{task.priority}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-grid">
        <StatCard color="blue" icon="☰" label="Total tasks" value={tasks.length} />
        <StatCard color="green" icon="✓" label="Completed" value={doneCount} />
        <StatCard color="red" icon="◷" label="Pending" value={pendingTasks.length} />
      </section>

      <section>
        <h2 className="home-title">How it works</h2>
        <div className="home-grid">
          {steps.map((step) => (
            <article key={step.id} className="card home-step">
              <span className="step-number">{step.id}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}