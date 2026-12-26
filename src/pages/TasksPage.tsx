import TaskCard from '../components/TaskCard'

export default function TasksPage() {
  return (
    <>
      <h1>Tasks</h1>
      <TaskCard title="Write tests" />
      <TaskCard title="Write README" />
    </>
  )
}