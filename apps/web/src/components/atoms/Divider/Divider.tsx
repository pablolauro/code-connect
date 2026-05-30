interface Props {
  label?: string
}

export function Divider({ label }: Props) {
  if (!label) {
    return <hr className="border-[--color-border] my-4" />
  }

  return (
    <div className="flex items-center gap-3 my-4">
      <hr className="flex-1 border-[--color-border]" />
      <span className="text-xs text-[--color-muted] whitespace-nowrap">{label}</span>
      <hr className="flex-1 border-[--color-border]" />
    </div>
  )
}
