'use client'

import { LuMinus, LuPlus } from 'react-icons/lu'
import { Button } from '@tokoqu/ui'

interface QtyStepperProps {
  qty: number
  onDec: () => void
  onInc: () => void
  /** Product name, used to build clear Indonesian aria-labels. */
  label?: string
}

/**
 * − / jumlah / + control. Reused in the catalog card, the product drawer, and
 * the cart. Buttons stay at the 44px icon size for easy tapping (including
 * older shoppers).
 */
export function QtyStepper({ qty, onDec, onInc, label }: QtyStepperProps) {
  const name = label ?? 'item'
  return (
    <div className="flex items-center gap-1.5">
      <Button size="icon" variant="outline" onClick={onDec} aria-label={`Kurangi jumlah ${name}`}>
        <LuMinus className="h-4 w-4" />
      </Button>
      <span
        className="w-7 text-center text-base font-semibold tabular-nums"
        aria-live="polite"
        aria-label={`Jumlah ${name}: ${qty}`}
      >
        {qty}
      </span>
      <Button size="icon" onClick={onInc} aria-label={`Tambah jumlah ${name}`}>
        <LuPlus className="h-4 w-4" />
      </Button>
    </div>
  )
}
