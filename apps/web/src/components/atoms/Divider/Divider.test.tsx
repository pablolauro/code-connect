import { render, screen } from '@testing-library/react'
import { Divider } from './Divider'

test('renders label when provided', () => {
  render(<Divider label="ou entre com outras contas" />)
  expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
})
