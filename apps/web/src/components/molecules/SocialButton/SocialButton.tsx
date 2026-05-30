interface Props {
  iconSrc: string
  label: string
  onClick?: () => void
}

export function SocialButton({ iconSrc, label, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center gap-1 p-3 rounded-lg
        text-xs text-[--color-muted]
        hover:bg-[--color-surface-input]
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[--color-primary]
        transition-colors duration-150 cursor-pointer"
    >
      <img src={iconSrc} alt="" className="w-7 h-7 object-contain" />
      {label}
    </button>
  )
}
