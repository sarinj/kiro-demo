import { useState } from 'react'
import { CalendarDays, Check } from 'lucide-react'
import { Outlet } from 'react-router'

export default function RootLayout() {
  const [today] = useState(() => new Date())

  return (
    <main className="mx-auto w-full max-w-[620px] px-4 py-10 sm:py-[12vh]">
      <header className="mb-6 flex items-center justify-between px-1">
        <div className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
          <span className="grid size-8 -rotate-6 place-items-center rounded-[10px] bg-primary text-white shadow-[3px_3px_0_#ffd1ad]">
            <Check size={21} strokeWidth={3.5} />
          </span>
          Daylist
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <CalendarDays size={16} />
          {today.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
        </div>
      </header>

      <Outlet />
    </main>
  )
}
