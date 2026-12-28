import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'
import type { Task } from '../hooks/useTodos'

interface TodoItemProps {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TodoItem({ task, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="flex min-h-16 items-center gap-3 py-2">
      <Checkbox
        id={task.id}
        checked={task.done}
        className="size-5 rounded-full border-2 border-[#cec9c1] shadow-none"
        onCheckedChange={() => onToggle(task.id)}
      />
      <label
        htmlFor={task.id}
        className={cn('flex-1 cursor-pointer py-2 font-medium wrap-anywhere', {
          'text-muted-foreground line-through': task.done,
        })}
      >
        {task.title}
      </label>
      <Button
        variant="ghost"
        size="icon"
        className="text-stone-400 hover:text-destructive"
        aria-label={'Delete ' + task.title}
        onClick={() => onDelete(task.id)}
      >
        <Trash2 />
      </Button>
    </li>
  )
}
