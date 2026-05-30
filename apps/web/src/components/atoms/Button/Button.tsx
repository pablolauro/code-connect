interface Props {
  children: React.ReactNode
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
  disabled?: boolean
}

export function Button({ children, type = 'button', onClick, disabled }: Props) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="w-full py-3 px-4 rounded-lg font-semibold text-base cursor-pointer
        bg-[--color-primary] text-[--color-primary-fg]
        hover:bg-[--color-primary-hover]
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[--color-primary]
        disabled:opacity-50 disabled:cursor-not-allowed
        transition-colors duration-150"
    >
      {children}
    </button>
  )
}
