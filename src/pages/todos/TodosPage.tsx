import { Button } from '@/components/ui/button'
import { TodoForm } from './components/TodoForm'
import { TodoItem } from './components/TodoItem'
import { useTodos } from './hooks/useTodos'

export default function TodosPage() {
  const { tasks, temporary, addTask, toggleTask, deleteTask, clearCompleted } = useTodos()
  const completed = tasks.filter((task) => task.done).length
  const remaining = tasks.length - completed

  return (
    <>
      <section className="rounded-3xl border bg-white px-5 pt-7 shadow-[0_8px_30px_#42250908,0_2px_4px_#42250905] sm:px-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">My tasks</h1>
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="24">
              <circle cx="12" cy="12" r="9" fill="none" stroke="#eeeae5" strokeWidth="3.5" />
              <circle
                cx="12"
                cy="12"
                r="9"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="3.5"
                transform="rotate(-90 12 12)"
                pathLength="100"
                strokeDasharray={(100 * completed) / (tasks.length || 1) + ' 100'}
              />
            </svg>
            {completed} of {tasks.length} done
          </div>
        </div>
        <TodoForm onAdd={addTask} />
        <ul className="divide-y">
          {tasks.map((task) => (
            <TodoItem key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />
          ))}
        </ul>
        {!tasks.length && (
          <p className="py-10 text-center text-muted-foreground">
            Your list is empty. Add a task above.
          </p>
        )}
        <footer className="flex items-center justify-between border-t py-3 text-sm text-muted-foreground">
          <output>
            {remaining} {remaining === 1 ? 'task' : 'tasks'} left
          </output>
          <Button variant="ghost" className="-mr-3" disabled={!completed} onClick={clearCompleted}>
            Clear completed
          </Button>
        </footer>
      </section>
      {temporary && (
        <p role="alert" className="mt-4 text-center">
          Storage unavailable. Changes will be lost on reload.
        </p>
      )}
    </>
  )
}
