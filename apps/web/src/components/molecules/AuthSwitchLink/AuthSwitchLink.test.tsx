import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthSwitchLink } from './AuthSwitchLink'

test('renders prompt text and navigable link', () => {
  render(
    <MemoryRouter>
      <AuthSwitchLink prompt="Ainda não tem conta?" linkLabel="Crie seu cadastro!" linkTo="/cadastro" />
    </MemoryRouter>
  )
  expect(screen.getByText('Ainda não tem conta?')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute('href', '/cadastro')
})
