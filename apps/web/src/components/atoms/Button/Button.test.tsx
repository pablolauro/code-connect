import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './Button'

test('renders label and fires click', async () => {
  const handleClick = vi.fn()
  render(<Button onClick={handleClick}>Login →</Button>)
  const btn = screen.getByRole('button', { name: 'Login →' })
  expect(btn).toBeInTheDocument()
  await userEvent.click(btn)
  expect(handleClick).toHaveBeenCalledOnce()
})
