interface Props {
  id: string
  type?: 'text' | 'password' | 'email'
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
}

export function Input({ id, type = 'text', value, onChange, placeholder }: Props) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-4 py-3 rounded-lg text-sm
        bg-[--color-surface-input] text-[--color-fg]
        placeholder:text-[--color-muted]
        border border-transparent
        focus:outline-none focus:border-[--color-primary]
        transition-colors duration-150"
    />
  )
}
