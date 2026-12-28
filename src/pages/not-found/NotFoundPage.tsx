import { Link } from 'react-router'
import { Button } from '@/components/ui/button'

export default function NotFoundPage() {
  return (
    <section className="rounded-3xl border bg-white p-8 text-center">
      <h1 className="mb-5 text-2xl font-bold">Page not found</h1>
      <Button asChild>
        <Link to="/">Back to my tasks</Link>
      </Button>
    </section>
  )
}
