import { Link } from 'react-router-dom'
import StatCard from '../components/StatCard'

const tasks = [
  { id: 1, title: 'Read coursework brief', done: true },
  { id: 2, title: 'Build the tasks page', done: false },
  { id: 3, title: 'Add a task form', done: false },
]
const steps = [
  { id: 1, title: 'Add a task', text: 'Write what you need to do.' },
  { id: 2, title: 'Track it', text: 'See what is still pending.' },
  { id: 3, title: 'Finish it', text: 'Mark it done or delete it.' },
]
export default function HomePage() {
  const doneCount = tasks.filter((task) => task.done).length

  return (
    <>
      <section className="hero">
        <div>
         <span className="pill">Personal Task Manager</span>
        <h1>
             Manage your tasks <span className="highlight">easily</span>
        </h1>
          <p>Add, track and finish your tasks in one place.</p>
          <Link to="/tasks" className="btn btn-primary">View My Tasks</Link>
          <Link to="/login" className="btn btn-outline">Login</Link>
        </div>

        <div className="card">
          <h2>Today</h2>
          <p>{doneCount} of {tasks.length} done</p>
          <ul>
            {tasks.map((task) => (
              <li key={task.id}>
                {task.title} - {task.done ? 'Done' : 'Pending'}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="stats">
        <StatCard label="Total tasks" value={tasks.length} />
        <StatCard label="Completed" value={doneCount} />
        <StatCard label="Pending" value={tasks.length - doneCount} />
      </section>

            <section>
        <h2>How it works</h2>
        <div className="stats">
          {steps.map((step) => (
            <article key={step.id} className="card stat">
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <p className="note">Demo app: your changes are lost when you refresh the page.</p>
    </>
  )
}