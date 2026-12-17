// @vitest-environment jsdom
import { afterEach, expect, test, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import Todo from './Todo'

afterEach(cleanup)

test('an unfinished todo shows its text and can be marked as done', () => {
  const todo = { text: 'Buy milk', done: false }
  const completeTodo = vi.fn()
  render(<Todo todo={todo} completeTodo={completeTodo} deleteTodo={vi.fn()} />)

  screen.getByText(todo.text)
  screen.getByText('This todo is not done')
  fireEvent.click(screen.getByRole('button', { name: 'Set as done' }))
  expect(completeTodo).toHaveBeenCalledWith(todo)
})

test('a completed todo can be deleted but cannot be completed again', () => {
  const todo = { text: 'Buy milk', done: true }
  const deleteTodo = vi.fn()
  render(<Todo todo={todo} completeTodo={vi.fn()} deleteTodo={deleteTodo} />)

  screen.getByText('This todo is done')
  expect(screen.queryByRole('button', { name: 'Set as done' })).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
  expect(deleteTodo).toHaveBeenCalledWith(todo)
})
