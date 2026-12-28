import { useRoutes } from 'react-router'
import TodosPage from '@/pages/todos/TodosPage'
import NotFoundPage from '@/pages/not-found/NotFoundPage'
import RootLayout from './layouts/RootLayout'

export function AppRoutes() {
  return useRoutes([
    {
      path: '/',
      element: <RootLayout />,
      children: [
        { index: true, element: <TodosPage /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ])
}
