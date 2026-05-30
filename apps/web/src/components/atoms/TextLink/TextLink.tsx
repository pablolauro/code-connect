import { Link } from 'react-router-dom'

interface BaseProps {
  children: React.ReactNode
  variant?: 'muted' | 'accent'
  icon?: React.ReactNode
}

type Props =
  | (BaseProps & { to: string; href?: never })
  | (BaseProps & { href: string; to?: never })

export function TextLink({ children, variant = 'muted', icon, to, href }: Props) {
  const className =
    variant === 'accent'
      ? 'text-[--color-accent] font-semibold hover:underline'
      : 'text-[--color-muted] text-sm hover:underline'

  const content = (
    <span className="inline-flex items-center gap-1">
      {children}
      {icon}
    </span>
  )

  if (to) {
    return <Link to={to} className={className}>{content}</Link>
  }

  return <a href={href} className={className}>{content}</a>
}
