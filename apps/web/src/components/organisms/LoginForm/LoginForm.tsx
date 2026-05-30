import { useState } from 'react'
import { Button } from '../../atoms/Button/Button'
import { Checkbox } from '../../atoms/Checkbox/Checkbox'
import { TextLink } from '../../atoms/TextLink/TextLink'
import { FormField } from '../../molecules/FormField/FormField'
import { FormHeader } from '../../molecules/FormHeader/FormHeader'
import { SocialLogin } from '../../molecules/SocialLogin/SocialLogin'
import { AuthSwitchLink } from '../../molecules/AuthSwitchLink/AuthSwitchLink'

interface LoginValues {
  email: string
  password: string
  remember: boolean
}

interface Props {
  onSubmit?: (values: LoginValues) => void
}

export function LoginForm({ onSubmit }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const values = { email, password, remember }
    if (onSubmit) {
      onSubmit(values)
    } else {
      console.log('login:', values)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FormHeader title="Login" subtitle="Boas-vindas! Faça seu login." />

      <FormField
        id="email"
        label="Email ou usuário"
        type="text"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="usuario123"
      />

      <FormField
        id="password"
        label="Senha"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        placeholder="••••••"
      />

      <div className="flex items-center justify-between mb-6">
        <Checkbox
          id="remember"
          label="Lembrar-me"
          checked={remember}
          onChange={e => setRemember(e.target.checked)}
        />
        <TextLink href="#" variant="muted">Esqueci a senha</TextLink>
      </div>

      <Button type="submit">Login →</Button>

      <SocialLogin />

      <AuthSwitchLink
        prompt="Ainda não tem conta?"
        linkLabel="Crie seu cadastro!"
        linkTo="/cadastro"
        icon={<span aria-hidden>📋</span>}
      />
    </form>
  )
}
