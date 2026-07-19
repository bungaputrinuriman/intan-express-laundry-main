'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { IconType } from 'react-icons'
import { LuCopy, LuCheck, LuLandmark, LuStore, LuCircleCheck } from 'react-icons/lu'
import { Button, Card, Input, Label, EmptyState } from '@tokoqu/ui'
import { cn, formatIDR, buildWhatsAppLink, formatWhatsAppMessage } from '@tokoqu/shared/utils'
import { siteConfig } from '@/config/site.config'
import { useCart } from '@/lib/cart-store'
import { storefront } from '@/lib/storefront'

type PaymentMethod = 'transfer' | 'cashier'

const PAYMENT_METHODS: { value: PaymentMethod; label: string; icon: IconType }[] = [
  { value: 'transfer', label: 'Transfer Bank', icon: LuLandmark },
  { value: 'cashier', label: 'Bayar di Kasir', icon: LuStore },
]

interface PlacedOrder {
  name: string
  total: number
}

export function CheckoutView() {
  const { lines, totalItems, totalPrice, clear } = useCart()
  const [name, setName] = useState('')
  const [payment, setPayment] = useState<PaymentMethod>('transfer')
  const [copied, setCopied] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [placed, setPlaced] = useState<PlacedOrder | null>(null)

  if (placed) {
    return (
      <Card className="p-6 text-center">
        <LuCircleCheck className="mx-auto h-14 w-14 text-[#0D9488]" />
        <h2 className="mt-3 font-display text-xl font-semibold text-[#042F2E]">Pesanan dicatat!</h2>
        {placed.name && (
          <p className="mt-1 text-sm text-[#0D9488]">a.n. {placed.name}</p>
        )}
        <div className="mt-4 border border-[#99F6E4] bg-[#F0FDFA] p-4 rounded-xl">
          <p className="text-sm text-[#0D9488]">Total yang dibayar di kasir</p>
          <p className="mt-1 text-3xl font-bold tabular-nums text-[#0369A1]">{formatIDR(placed.total)}</p>
        </div>
        <p className="mt-3 text-sm text-[#0D9488]">
          Tunjukkan pesanan ini saat membayar di kasir.
        </p>
     <Link href="/" className="mt-6 block">
    <Button 
      fullWidth 
      className="bg-gradient-to-r from-[#0D9488] to-[#0369A1] hover:from-[#0F766E] hover:to-[#0284C7] text-white font-bold py-3 rounded-xl shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40 transition-all duration-300"
    >
      Kembali ke Katalog
    </Button>
        </Link>
      </Card>
    )
  }

  if (totalItems === 0) {
    return (
      <EmptyState
        title="Belum ada pesanan"
        description="Tambahkan produk sebelum checkout."
        action={
          <Link href="/">
            <Button className="bg-[#0369A1] hover:bg-[#0D9488] text-white">Lihat katalog</Button>
          </Link>
        }
      />
    )
  }

  const { bank, accountNumber, accountName } = siteConfig.bankAccount

  async function copyAccount() {
    try {
      await navigator.clipboard.writeText(accountNumber)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore
    }
  }

  const orderItems = lines.map((l) => ({
    productId: l.product.id,
    name: l.note ? `${l.product.name} (${l.note})` : l.product.name,
    price: l.product.price,
    qty: l.qty,
  }))

  const waMessage = formatWhatsAppMessage({
    businessName: siteConfig.businessName,
    items: lines.map((l) => ({
      name: l.note ? `${l.product.name} (${l.note})` : l.product.name,
      qty: l.qty,
      price: l.product.price,
    })),
    total: totalPrice,
    customerName: name || undefined,
  })
  const waLink = buildWhatsAppLink(siteConfig.whatsappNumber, waMessage)

  async function confirmViaWhatsApp() {
    if (submitting) return
    setSubmitting(true)
    setError(null)
    try {
      await storefront.createOrder({
        customerName: name.trim() || undefined,
        items: orderItems,
        note: 'Pembayaran: Transfer Bank',
        total: totalPrice,
      })
      const link = document.createElement('a')
      link.href = waLink
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.click()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal mengirim pesanan. Coba lagi.')
    } finally {
      setSubmitting(false)
    }
  }

  async function placeCashierOrder() {
    if (submitting) return
    setSubmitting(true)
    setError(null)
    const orderTotal = totalPrice
    const trimmedName = name.trim()
    try {
      await storefront.createOrder({
        customerName: trimmedName || undefined,
        items: orderItems,
        note: 'Pembayaran: Bayar di Kasir',
        total: orderTotal,
      })
      setPlaced({ name: trimmedName, total: orderTotal })
      clear()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal mengirim pesanan. Coba lagi.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="mb-2 font-semibold text-[#042F2E]">Metode pembayaran</p>
        <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Metode pembayaran">
          {PAYMENT_METHODS.map((m) => {
            const selected = payment === m.value
            const Icon = m.icon
            return (
              <button
                key={m.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setPayment(m.value)}
                className={cn(
                  'flex min-h-20 cursor-pointer flex-col items-center justify-center gap-1.5 border p-3 text-center transition-all active:scale-[0.98] rounded-xl',
                  selected
                    ? 'border-[#0369A1] bg-[#F0FDFA] ring-2 ring-[#0369A1]/20 shadow-md'
                    : 'border-[#99F6E4] bg-white text-[#0D9488] hover:border-[#0369A1]/30',
                )}
              >
                <Icon className={cn('h-6 w-6', selected ? 'text-[#0369A1]' : 'text-[#0D9488]')} aria-hidden />
                <span className={cn('text-sm font-medium', selected ? 'text-[#042F2E]' : 'text-[#0D9488]')}>
                  {m.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <Card className="p-4 border border-[#99F6E4]/40 rounded-xl shadow-sm">
        <h2 className="mb-2 font-semibold text-[#042F2E]">Ringkasan pesanan</h2>
        <ul className="flex flex-col gap-2 text-sm">
          {lines.map((l) => (
            <li key={l.id} className="flex justify-between gap-3">
              <span className="min-w-0 text-[#042F2E]">
                {l.product.name} × {l.qty}
                {l.note && (
                  <span className="block text-xs text-[#0D9488]">Catatan: {l.note}</span>
                )}
              </span>
              <span className="shrink-0 tabular-nums text-[#0369A1] font-semibold">
                {formatIDR(l.product.price * l.qty)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between border-t border-[#99F6E4] pt-3 text-sm">
          <span className="text-[#0D9488]">Total {totalItems} item</span>
          <span className="text-base font-bold tabular-nums text-[#0369A1]">{formatIDR(totalPrice)}</span>
        </div>
      </Card>

      {payment === 'transfer' && (
        <Card className="p-4 border border-[#99F6E4]/40 rounded-xl shadow-sm bg-[#F0FDFA]/50">
          <h2 className="mb-2 font-semibold text-[#042F2E]">Transfer ke rekening</h2>
          <dl className="flex flex-col gap-1.5 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#0D9488]">Bank</dt>
              <dd className="font-medium text-[#042F2E]">{bank}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[#0D9488]">No. Rekening</dt>
              <dd className="flex items-center gap-2">
                <span className="font-semibold tabular-nums text-[#042F2E]">{accountNumber}</span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={copyAccount}
                  aria-label="Salin nomor rekening"
                  className="gap-1.5 border-[#99F6E4] text-[#0369A1] hover:bg-[#F0FDFA]"
                >
                  {copied ? (
                    <>
                      <LuCheck className="h-4 w-4" /> Tersalin
                    </>
                  ) : (
                    <>
                      <LuCopy className="h-4 w-4" /> Salin
                    </>
                  )}
                </Button>
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#0D9488]">Atas Nama</dt>
              <dd className="font-medium text-[#042F2E]">{accountName}</dd>
            </div>
            <div className="mt-2 flex justify-between border-t border-[#99F6E4] pt-2">
              <dt className="text-[#0D9488]">Jumlah transfer</dt>
              <dd className="font-bold tabular-nums text-[#0369A1] text-lg">
                {formatIDR(totalPrice)}
              </dd>
            </div>
          </dl>
        </Card>
      )}

      {payment === 'cashier' && (
        <Card className="p-4 border border-[#99F6E4]/40 rounded-xl shadow-sm bg-[#F0FDFA]/50">
          <h2 className="mb-1 font-semibold text-[#042F2E]">Bayar di kasir</h2>
          <p className="text-sm text-[#0D9488]">
            Pesananmu dicatat sekarang. Pembayaran dilakukan langsung di kasir saat pengambilan barang.
          </p>
        </Card>
      )}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="name" className="text-[#042F2E] font-medium">Nama pemesan (opsional)</Label>
        <Input
          id="name"
          placeholder="Nama kamu"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border-[#99F6E4] focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 rounded-xl"
        />
      </div>

      {error && <p className="text-center text-sm text-[#F97316]">{error}</p>}

      {payment === 'transfer' ? (
        <>
          <Button
            fullWidth
            size="lg"
            disabled={submitting}
            onClick={confirmViaWhatsApp}
            className="bg-[#0369A1] hover:bg-[#0D9488] text-white font-bold shadow-md shadow-teal-200/30 transition-all"
          >
            {submitting ? 'Mengirim…' : 'Konfirmasi via WhatsApp'}
          </Button>
          <p className="text-center text-xs text-[#0D9488]">
            Setelah transfer, klik tombol di atas untuk mengirim konfirmasi pesanan.
          </p>
        </>
      ) : (
        <>
          <Button
            fullWidth
            size="lg"
            disabled={submitting}
            onClick={placeCashierOrder}
            className="bg-[#0369A1] hover:bg-[#0D9488] text-white font-bold shadow-md shadow-teal-200/30 transition-all"
          >
            {submitting ? 'Mengirim…' : 'Pesan sekarang'}
          </Button>
          <p className="text-center text-xs text-[#0D9488]">
            Bayar langsung di kasir saat pengambilan barang.
          </p>
        </>
      )}
    </div>
  )
}