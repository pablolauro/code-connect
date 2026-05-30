import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SocialButton } from './SocialButton'

test('renders icon and label, fires click', async () => {
  const handleClick = vi.fn()
  render(<SocialButton iconSrc="/github.png" label="Github" onClick={handleClick} />)
  expect(screen.getByText('Github')).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Github' }))
  expect(handleClick).toHaveBeenCalledOnce()
})
