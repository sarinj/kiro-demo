import { useState } from 'react'

export interface Task {
  id: string
  title: string
  done: boolean
}

const storageKey = 'daylist.tasks'
const examples: Task[] = [
  { id: '1', title: 'Plan the week ahead', done: false },
  { id: '2', title: 'Pick up fresh flowers', done: false },
  { id: '3', title: 'Read a chapter before bed', done: false },
  { id: '4', title: 'Water the plants', done: true },
  { id: '5', title: 'Go for a morning walk', done: true },
]

function loadTasks(): Task[] {
  try {
    const saved = localStorage.getItem(storageKey)
    if (!saved) return examples
    const tasks = JSON.parse(saved)
    if (
      Array.isArray(tasks) &&
      tasks.every(
        (task) =>
          typeof task?.id === 'string' &&
          typeof task.title === 'string' &&
          typeof task.done === 'boolean',
      )
    )
      return tasks
  } catch {
    return examples
  }
  return examples
}

export function useTodos() {
  const [tasks, setTasks] = useState(loadTasks)
  const [temporary, setTemporary] = useState(false)
  function saveTasks(next: Task[]) {
    setTasks(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setTemporary(false)
    } catch {
      setTemporary(true)
    }
  }

  function addTask(value: string) {
    const title = value.trim()
    if (!title) return
    saveTasks([{ id: crypto.randomUUID(), title, done: false }, ...tasks])
  }

  function toggleTask(id: string) {
    saveTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)))
  }

  function deleteTask(id: string) {
    saveTasks(tasks.filter((task) => task.id !== id))
  }

  function clearCompleted() {
    saveTasks(tasks.filter((task) => !task.done))
  }

  return { tasks, temporary, addTask, toggleTask, deleteTask, clearCompleted }
}
