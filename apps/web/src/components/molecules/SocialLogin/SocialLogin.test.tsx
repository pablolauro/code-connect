import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SocialLogin } from './SocialLogin'

test('renders Github and Gmail buttons', () => {
  render(<SocialLogin />)
  expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Gmail' })).toBeInTheDocument()
})

test('calls onProviderClick with correct provider', async () => {
  const handler = vi.fn()
  render(<SocialLogin onProviderClick={handler} />)
  await userEvent.click(screen.getByRole('button', { name: 'Github' }))
  expect(handler).toHaveBeenCalledWith('github')
})
