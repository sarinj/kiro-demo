import { useRef, type SubmitEvent } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface TodoFormProps {
  onAdd: (title: string) => void
}

export function TodoForm({ onAdd }: TodoFormProps) {
  const input = useRef<HTMLInputElement>(null)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const field = input.current
    if (!field) return
    onAdd(field.value)
    field.value = ''
    field.focus()
  }

  return (
    <form className="mb-3 flex gap-2" onSubmit={handleSubmit}>
      <Input
        ref={input}
        aria-label="New task"
        placeholder="Add a task…"
        className="h-12 rounded-xl bg-background px-4 md:text-base"
      />
      <Button type="submit" className="h-12 rounded-xl px-5 text-base font-semibold">
        <Plus strokeWidth={2.5} /> Add
      </Button>
    </form>
  )
}
