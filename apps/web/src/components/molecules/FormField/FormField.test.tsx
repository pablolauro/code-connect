import { render, screen } from '@testing-library/react'
import { useState } from 'react'
import { FormField } from './FormField'

function Wrapper() {
  const [value, setValue] = useState('')
  return (
    <FormField
      id="email"
      label="Email ou usuário"
      value={value}
      onChange={e => setValue(e.target.value)}
      placeholder="usuario123"
    />
  )
}

test('renders label linked to input', () => {
  render(<Wrapper />)
  expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
})

test('shows error message when provided', () => {
  render(
    <FormField id="x" label="X" value="" onChange={() => undefined} error="Campo obrigatório" />
  )
  expect(screen.getByText('Campo obrigatório')).toBeInTheDocument()
})
