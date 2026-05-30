import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { LoginPage } from './LoginPage'

test('renders the login page with heading and submit button', () => {
  render(
    <MemoryRouter>
      <LoginPage />
    </MemoryRouter>
  )
  expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
})
