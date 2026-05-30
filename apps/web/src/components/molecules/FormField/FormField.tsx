import { Input } from '../../atoms/Input/Input'
import { Label } from '../../atoms/Label/Label'

interface Props {
  id: string
  label: string
  type?: 'text' | 'password' | 'email'
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  error?: string
}

export function FormField({ id, label, type, value, onChange, placeholder, error }: Props) {
  return (
    <div className="flex flex-col gap-1 mb-4">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} value={value} onChange={onChange} placeholder={placeholder} />
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  )
}
