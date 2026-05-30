import { TextLink } from '../../atoms/TextLink/TextLink'

interface Props {
  prompt: string
  linkLabel: string
  linkTo: string
  icon?: React.ReactNode
}

export function AuthSwitchLink({ prompt, linkLabel, linkTo, icon }: Props) {
  return (
    <p className="text-center text-sm text-[--color-muted] mt-6">
      {prompt}{' '}
      <TextLink to={linkTo} variant="accent" icon={icon}>
        {linkLabel}
      </TextLink>
    </p>
  )
}
