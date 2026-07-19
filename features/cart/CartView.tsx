'use client'

import Link from 'next/link'
import { LuTrash2 } from 'react-icons/lu'
import { Button, Card, MobileBottomCTA, EmptyState } from '@tokoqu/ui'
import { formatIDR } from '@tokoqu/shared/utils'
import { useCart } from '@/lib/cart-store'
import { QtyStepper } from '@/components/QtyStepper'
import { ProductImage } from '@/components/ProductImage'

export function CartView() {
  const { lines, totalItems, totalPrice, setQty, remove } = useCart()

  if (totalItems === 0) {
    return (
      <EmptyState
        title="Keranjang masih kosong"
        description="Pilih produk favoritmu dulu yuk."
        action={
          <Link href="/">
            <Button>Lihat katalog</Button>
          </Link>
        }
      />
    )
  }

  return (
    <>
      <div className="flex flex-col gap-3 pb-[var(--spacing-cta)]">
        {lines.map((line) => (
          <Card key={line.id} className="flex items-center gap-3 p-3">
            <ProductImage
              src={line.product.image}
              alt={line.product.name}
              category={line.product.category}
              sizes="64px"
              className="h-16 w-16"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{line.product.name}</p>
              {line.note && (
                <p className="truncate text-xs text-[var(--color-foreground-muted)]">
                  Catatan: {line.note}
                </p>
              )}
              <p className="text-sm text-[var(--color-foreground-muted)]">
                {formatIDR(line.product.price)}
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-2">
              <button
                type="button"
                onClick={() => remove(line.id)}
                aria-label={`Hapus ${line.product.name}`}
                className="text-[var(--color-foreground-muted)] active:scale-95"
              >
                <LuTrash2 className="h-4 w-4" />
              </button>
              <QtyStepper
                qty={line.qty}
                label={line.product.name}
                onDec={() => setQty(line.id, line.qty - 1)}
                onInc={() => setQty(line.id, line.qty + 1)}
              />
            </div>
          </Card>
        ))}
      </div>

      <MobileBottomCTA>
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-[var(--color-foreground-muted)]">Total ({totalItems} item)</span>
          <span className="font-semibold">{formatIDR(totalPrice)}</span>
        </div>
        <Link href="/checkout">
          <Button fullWidth size="lg">
            Lanjut ke pembayaran
          </Button>
        </Link>
      </MobileBottomCTA>
    </>
  )
}
