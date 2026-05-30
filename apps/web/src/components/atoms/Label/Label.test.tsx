import { render, screen } from '@testing-library/react'
import { Label } from './Label'

test('renders label text with correct htmlFor', () => {
  render(<Label htmlFor="email">Email ou usuário</Label>)
  const label = screen.getByText('Email ou usuário')
  expect(label).toBeInTheDocument()
  expect(label).toHaveAttribute('for', 'email')
})
