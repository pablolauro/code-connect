import { Divider } from '../../atoms/Divider/Divider'
import { SocialButton } from '../SocialButton/SocialButton'

interface Props {
  onProviderClick?: (provider: 'github' | 'gmail') => void
}

export function SocialLogin({ onProviderClick }: Props) {
  return (
    <div>
      <Divider label="ou entre com outras contas" />
      <div className="flex justify-center gap-6 mt-2">
        <SocialButton
          iconSrc="/github.png"
          label="Github"
          onClick={() => onProviderClick?.('github')}
        />
        <SocialButton
          iconSrc="/gmail.png"
          label="Gmail"
          onClick={() => onProviderClick?.('gmail')}
        />
      </div>
    </div>
  )
}
