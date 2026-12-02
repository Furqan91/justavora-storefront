import { Icon } from './Icon'

interface QuantityInputProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  label?: string
  small?: boolean
  /** Stretches the stepper across the full width of its container. */
  wide?: boolean
}

export function QuantityInput({ value, onChange, min = 1, max = 99, label = 'Quantity', small = false, wide = false }: QuantityInputProps) {
  return (
    <div className={`qty${small ? ' qty-sm' : ''}${wide ? ' qty-wide' : ''}`} role="group" aria-label={label}>
      <button type="button" aria-label="Decrease quantity" disabled={value <= min} onClick={() => onChange(value - 1)}>
        <Icon name="minus" size={16} />
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Icon name="plus" size={16} />
      </button>
    </div>
  )
}
