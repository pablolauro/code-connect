import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { Checkbox } from './Checkbox'

function Wrapper() {
  const [checked, setChecked] = useState(false)
  return <Checkbox id="remember" label="Lembrar-me" checked={checked} onChange={e => setChecked(e.target.checked)} />
}

test('toggles checked state on click', async () => {
  render(<Wrapper />)
  const checkbox = screen.getByRole('checkbox', { name: 'Lembrar-me' })
  expect(checkbox).not.toBeChecked()
  await userEvent.click(checkbox)
  expect(checkbox).toBeChecked()
})
