import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, expect, test } from 'vitest'
import { AppRoutes } from '@/app/router'

afterEach(cleanup)

test('unknown paths keep the header and offer a route back to the list', async () => {
  const user = userEvent.setup()
  render(
    <MemoryRouter initialEntries={['/unknown/path']}>
      <AppRoutes />
    </MemoryRouter>,
  )
  const brand = screen.getByText('Daylist')
  expect(screen.getByRole('heading').textContent).toBe('Page not found')
  await user.click(screen.getByRole('link', { name: 'Back to my tasks' }))
  expect(screen.getByRole('heading').textContent).toBe('My tasks')
  expect(screen.getByText('Daylist')).toBe(brand)
})
