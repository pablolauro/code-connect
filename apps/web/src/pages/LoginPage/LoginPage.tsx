import { AuthTemplate } from '../../components/templates/AuthTemplate/AuthTemplate'
import { LoginForm } from '../../components/organisms/LoginForm/LoginForm'

export function LoginPage() {
  return (
    <AuthTemplate bannerSrc="/banner-login.png" bannerAlt="Desenvolvedora sorridente em ambiente tech">
      <LoginForm />
    </AuthTemplate>
  )
}
