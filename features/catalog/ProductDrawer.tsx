'use client'

import { useEffect, useState } from 'react'
import { LuX, LuShoppingCart } from 'react-icons/lu'
import { Button, Sheet } from '@tokoqu/ui'
import { formatIDR } from '@tokoqu/shared/utils'
import type { Product } from '@tokoqu/shared/types'
import { useCart } from '@/lib/cart-store'
import { QtyStepper } from '@/components/QtyStepper'
import { ProductImage } from '@/components/ProductImage'

interface ProductDrawerProps {
  product: Product | null
  open: boolean
  onClose: () => void
}

export function ProductDrawer({ product, open, onClose }: ProductDrawerProps) {
  const { add } = useCart()
  const [qty, setQty] = useState(1)
  const [note, setNote] = useState('')

  useEffect(() => {
    setQty(1)
    setNote('')
  }, [product?.id])

  if (!product) return null

  const total = product.price * qty

  const getUnit = (product: Product) => {
    if (product.name.includes('Karpet')) return 'per m'
    if (product.name.includes('Helm')) return 'per pcs'
    if (product.name.includes('Boneka')) return 'per pcs'
    if (product.name.includes('Sepatu')) return 'per pasang'
    if (product.name.includes('Sprei') || product.name.includes('Bed Cover')) return 'per pcs'
    if (product.name.includes('Selimut')) return 'per kg'
    return 'per kg'
  }

  function handleAdd() {
    if (!product) return
    add(product, qty, note)
    onClose()
  }

  return (
    <Sheet 
      open={open} 
      onClose={onClose} 
      side="bottom" 
      className="rounded-t-2xl sm:rounded-2xl max-w-md mx-auto left-0 right-0 bottom-0 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 shadow-2xl"
    >
      <div className="flex max-h-[92dvh] sm:max-h-[80dvh] flex-col bg-white rounded-t-2xl sm:rounded-2xl">
        
        {/* Header - padding dikurangi sedikit */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#99F6E4]/30">
          <h2 className="font-display text-[#042F2E] text-sm font-bold truncate max-w-[80%]">
            {product.name}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#F0FDFA] transition-colors"
            aria-label="Tutup"
          >
            <LuX className="h-4 w-4 text-[#0D9488]" />
          </button>
        </div>

        {/* Konten Utama - space-y diturunkan dari 4 ke 2.5 */}
        <div className="flex-1 overflow-y-auto px-4 pb-3 space-y-2.5">
          
          {/* Gambar Diperkecil biar hemat ruang vertikal */}
          <div className="mt-2 aspect-square w-full max-w-[160px] mx-auto rounded-xl overflow-hidden bg-[#F0FDFA] border border-[#99F6E4]/30 relative shadow-sm">
            <ProductImage
              src={product.image}
              alt={product.name}
              category={product.category}
              aspect="square"
              priority
              sizes="(max-w-md) 100vw, 160px"
              className="absolute inset-0 w-full h-full object-contain p-2"
            />
          </div>

          {/* Harga - Margin dirapatkan */}
          <div className="flex items-baseline justify-center gap-1.5 pt-0.5">
            <p className="font-display text-[#0369A1] font-black text-lg leading-none">
              {formatIDR(product.price)}
            </p>
            <p className="text-[#0D9488] text-[11px] font-bold">
              / {getUnit(product).replace('per ', '')}
            </p>
          </div>

          {/* Deskripsi */}
          {product.description && (
            <div className="bg-[#F0FDFA] rounded-xl px-3 py-1.5 border border-[#99F6E4]/20">
              <p className="text-[#0D9488] text-[11px] leading-relaxed font-medium">
                {product.description}
              </p>
            </div>
          )}

          {/* Input Catatan (Tinggi h-10 biar ga makan tempat) */}
          <div>
            <label htmlFor="item-note" className="block text-[11px] font-bold text-[#042F2E] mb-1">
              Catatan <span className="text-[#0D9488]/60 font-normal">(opsional)</span>
            </label>
            <textarea
              id="item-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Contoh: ukuran L, warna hitam"
              className="min-h-[40px] h-10 w-full rounded-xl border border-[#99F6E4] bg-white px-3 py-1.5 text-xs text-[#042F2E] placeholder:text-[#0D9488]/40 outline-none focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 transition-all resize-none"
            />
          </div>

          {/* Stepper Kuantitas */}
          <div className="flex items-center justify-between bg-[#F0FDFA] rounded-xl px-4 py-1.5 border border-[#99F6E4]/30 [&&_button]:bg-[#0D9488] [&&_button]:text-white [&&_button]:border-none [&&_button:hover]:bg-[#0369A1]">
            <span className="text-xs font-bold text-[#042F2E]">Jumlah Pesanan</span>
            <QtyStepper
              qty={qty}
              label={product.name}
              onDec={() => setQty((q) => Math.max(1, q - 1))}
              onInc={() => setQty((q) => q + 1)}
            />
          </div>
        </div>

        {/* Footer Tombol Aksi */}
        <div className="border-t border-[#99F6E4]/30 px-4 py-2.5 bg-white rounded-b-2xl">
          <Button
            fullWidth
            size="lg"
            onClick={handleAdd}
            className="bg-gradient-to-r from-[#0369A1] to-[#0D9488] hover:from-[#025a8b] hover:to-[#0b7e74] text-white font-bold shadow-md shadow-teal-100 transition-all justify-between text-xs py-2.5 rounded-xl border-none"
          >
            <span className="flex items-center gap-2">
              <LuShoppingCart className="h-4 w-4" />
              Tambah ke Keranjang
            </span>
            <span className="bg-white/20 px-2.5 py-0.5 rounded-md text-xs font-black backdrop-blur-sm">
              {formatIDR(total)}
            </span>
          </Button>
        </div>
      </div>
    </Sheet>
  )
}