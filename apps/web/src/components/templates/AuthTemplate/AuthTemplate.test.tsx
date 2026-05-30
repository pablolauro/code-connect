import { render, screen } from '@testing-library/react'
import { AuthTemplate } from './AuthTemplate'

test('renders banner image and children slot', () => {
  render(
    <AuthTemplate bannerSrc="/banner-login.png" bannerAlt="Banner de login">
      <p>Conteúdo do formulário</p>
    </AuthTemplate>
  )
  expect(screen.getByAltText('Banner de login')).toBeInTheDocument()
  expect(screen.getByText('Conteúdo do formulário')).toBeInTheDocument()
})
