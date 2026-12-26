import TaskCard from './components/TaskCard'
import Navbar from './components/Navbar'        // NEW: import it here

export default function App() {
  return (
    <main>
      <Navbar />                                 {/* NEW: show it here */}
      <h1>My Task Manager</h1>
      <p>Keep track of what you need to do.</p>

      <TaskCard title="Write tests" />
      <TaskCard title="Write README" />
    </main>
  )
}