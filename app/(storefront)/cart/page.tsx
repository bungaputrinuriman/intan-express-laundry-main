import { CartView } from '@/features/cart/CartView'

export default function CartPage() {
  return (
    <>
      <div className="mb-5 mt-1 border-b border-[var(--color-foreground)] pb-2">
        <p className="eyebrow text-[var(--color-foreground-muted)]">Pesanan</p>
        <h1 className="font-display text-2xl font-semibold tracking-tight">Keranjang</h1>
      </div>
      <CartView />
    </>
  )
}
