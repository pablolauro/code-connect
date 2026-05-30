import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { Input } from './Input'

function Wrapper() {
  const [value, setValue] = useState('')
  return <Input id="test" value={value} onChange={e => setValue(e.target.value)} placeholder="tipo" />
}

test('renders and accepts input', async () => {
  render(<Wrapper />)
  const input = screen.getByPlaceholderText('tipo')
  await userEvent.type(input, 'hello')
  expect(input).toHaveValue('hello')
})
