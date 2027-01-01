import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Task } from '../types/task'

interface TaskState {
  tasks: Task[]
  loaded: boolean
  setTasks: (tasks: Task[]) => void
  deleteTask: (id: number) => void
  addTask: (task: Task) => void
  toggleTask: (id: number) => void
  updateTask: (updated: Task) => void
}

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: [],
      loaded: false,
      setTasks: (tasks) => set({ tasks, loaded: true }),
      deleteTask: (id) =>
        set((state) => ({ tasks: state.tasks.filter((task) => task.id !== id) })),
      addTask: (task) => set((state) => ({ tasks: [task, ...state.tasks] })),
      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, done: !task.done } : task,
          ),
        })),
      updateTask: (updated) =>
        set((state) => ({
          tasks: state.tasks.map((task) => (task.id === updated.id ? updated : task)),
        })),
    }),
    { name: 'mytracker-tasks' },
  ),
)