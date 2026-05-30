import { render, screen } from '@testing-library/react'
import { FormHeader } from './FormHeader'

test('renders title and subtitle', () => {
  render(<FormHeader title="Login" subtitle="Boas-vindas! Faça seu login." />)
  expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
  expect(screen.getByText('Boas-vindas! Faça seu login.')).toBeInTheDocument()
})
