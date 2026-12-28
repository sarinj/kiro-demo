import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test } from 'vitest'
import TodosPage from '@/pages/todos/TodosPage'

afterEach(() => {
  cleanup()
  localStorage.clear()
})

test('ignores blank input, trims a title and keeps the empty list after deletion', async () => {
  localStorage.setItem('daylist.tasks', '[]')
  const user = userEvent.setup()
  const view = render(<TodosPage />)
  const input = screen.getByRole('textbox', { name: 'New task' })
  await user.type(input, '   {Enter}')
  expect(screen.queryByRole('checkbox')).toBeNull()

  await user.type(input, '  Buy tea   {Enter}')
  expect(screen.getByText('Buy tea').textContent).toBe('Buy tea')
  expect(document.activeElement).toBe(input)
  await user.click(screen.getByRole('button', { name: 'Delete Buy tea' }))
  view.unmount()
  render(<TodosPage />)
  expect(screen.queryByRole('checkbox')).toBeNull()
})

test('persists completion and clears only finished tasks', async () => {
  const user = userEvent.setup()
  const view = render(<TodosPage />)
  await user.click(screen.getByRole('checkbox', { name: 'Plan the week ahead' }))
  view.unmount()
  render(<TodosPage />)
  expect(screen.getByRole('status').textContent).toBe('2 tasks left')
  expect(screen.getAllByRole('checkbox', { checked: true })).toHaveLength(3)
  await user.click(screen.getByRole('button', { name: 'Clear completed' }))
  expect(screen.getAllByRole('checkbox')).toHaveLength(2)
  expect(screen.queryByRole('checkbox', { checked: true })).toBeNull()
})
