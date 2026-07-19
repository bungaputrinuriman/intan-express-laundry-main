import { CheckoutView } from '@/features/checkout/CheckoutView'

export default function CheckoutPage() {
  return (
    <>
      <div className="mb-5 mt-1 border-b border-[var(--color-foreground)] pb-2">
        <p className="eyebrow text-[var(--color-foreground-muted)]">Selesaikan pesanan</p>
        <h1 className="font-display text-2xl font-semibold tracking-tight">Pembayaran</h1>
      </div>
      <CheckoutView />
    </>
  )
}
