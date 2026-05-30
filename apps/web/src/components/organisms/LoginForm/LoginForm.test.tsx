import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { LoginForm } from './LoginForm'

function renderForm(onSubmit = vi.fn()) {
  return render(
    <MemoryRouter>
      <LoginForm onSubmit={onSubmit} />
    </MemoryRouter>
  )
}

test('renders all key fields and the submit button', () => {
  renderForm()
  expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
  expect(screen.getByLabelText('Senha')).toBeInTheDocument()
  expect(screen.getByRole('checkbox', { name: 'Lembrar-me' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
})

test('calls onSubmit with form values', async () => {
  const onSubmit = vi.fn()
  renderForm(onSubmit)

  await userEvent.type(screen.getByLabelText('Email ou usuário'), 'user@test.com')
  await userEvent.type(screen.getByLabelText('Senha'), 'secret')
  await userEvent.click(screen.getByRole('checkbox', { name: 'Lembrar-me' }))
  await userEvent.click(screen.getByRole('button', { name: /login/i }))

  expect(onSubmit).toHaveBeenCalledWith({
    email: 'user@test.com',
    password: 'secret',
    remember: true,
  })
})
