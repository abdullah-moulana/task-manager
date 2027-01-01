import { create } from 'zustand'
import type { Task } from '../types/task'

interface TaskState {
  tasks: Task[]
  loaded: boolean
  setTasks: (tasks: Task[]) => void
  deleteTask: (id: number) => void
}

export const useTaskStore = create<TaskState>()((set) => ({
  tasks: [],
  loaded: false,
  setTasks: (tasks) => set({ tasks, loaded: true }),
  deleteTask: (id) =>
    set((state) => ({ tasks: state.tasks.filter((task) => task.id !== id) })),
}))