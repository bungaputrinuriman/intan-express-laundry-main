'use client'

import Link from 'next/link'
import { Button, MobileBottomCTA } from '@tokoqu/ui'
import { formatIDR } from '@tokoqu/shared/utils'
import { useCart } from '@/lib/cart-store'

export function CartBar() {
  const { totalItems, totalPrice } = useCart()
  if (totalItems === 0) return null

  return (
    <MobileBottomCTA>
      <Link href="/cart">
        <Button fullWidth size="lg" className="justify-between">
          <span>
            {totalItems} item · {formatIDR(totalPrice)}
          </span>
          <span>Keranjang</span>
        </Button>
      </Link>
    </MobileBottomCTA>
  )
}
