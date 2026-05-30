interface Props {
  title: string
  subtitle: string
}

export function FormHeader({ title, subtitle }: Props) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-[--color-fg] mb-1">{title}</h1>
      <p className="text-sm text-[--color-muted]">{subtitle}</p>
    </div>
  )
}
