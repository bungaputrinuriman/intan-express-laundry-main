'use client'

import { Button } from '@tokoqu/ui'
import { formatIDR } from '@tokoqu/shared/utils'
import type { Product } from '@tokoqu/shared/types'
import { useCart, lineKey } from '@/lib/cart-store'
import { QtyStepper } from '@/components/QtyStepper'
import { ProductImage } from '@/components/ProductImage'

interface ProductCardProps {
  product: Product
  onOpenDetail: (product: Product) => void
}

export function ProductCard({ product, onOpenDetail }: ProductCardProps) {
  const { lines, add, setQty } = useCart()
  const soldOut = !product.available

  const id = lineKey(product.id)
  const line = lines.find((l) => l.id === id)

  const getBadgeLabel = (category: string) => {
    if (category === 'Laundry Khusus') return 'LAUNDRY KHUSUS'
    return 'LAUNDRY HARIAN'
  }

  const getUnit = (product: Product) => {
    if (product.name.includes('Karpet')) return 'per m'
    if (product.name.includes('Helm')) return 'per pcs'
    if (product.name.includes('Boneka')) return 'per pcs'
    if (product.name.includes('Sepatu')) return 'per pasang'
    if (product.name.includes('Sprei') || product.name.includes('Bed Cover')) return 'per pcs'
    if (product.name.includes('Selimut')) return 'per kg'
    return 'per kg'
  }

  return (
    <div className="flex flex-col w-full bg-transparent group">
      
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-3">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          aria-label={`Lihat detail ${product.name}`}
          className="relative block w-full h-full cursor-pointer overflow-hidden bg-gray-100"
        >
          <ProductImage
            src={product.image}
            alt={product.name}
            category={product.category}
            aspect="square"
            sizes="(max-w-640px) 50vw, 240px"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {soldOut && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-[#042F2E] text-white text-[10px] font-bold px-3 py-1 rounded-full">
                Habis
              </span>
            </div>
          )}
        </button>

        {product.category && !soldOut && (
          <div className="absolute bottom-0 left-0 bg-[#E6F4F1]/90 backdrop-blur-sm border border-[#99F6E4]/40 text-[#0F4C43] text-[10px] font-extrabold tracking-widest pl-4 pr-5 py-1.5 rounded-tr-2xl rounded-bl-2xl">
            {getBadgeLabel(product.category)}
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 px-1 space-y-1">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="text-left w-full focus:outline-none"
        >
          <h3 className="text-[#042F2E] font-bold text-[15px] leading-snug inline">
            {product.name} <span className="font-medium text-[14px]">({getUnit(product)})</span>
          </h3>
        </button>

        <div className="text-[#042F2E] font-extrabold text-[16px] pb-2">
          {formatIDR(product.price)}
        </div>

        <div className="w-full mt-auto pt-1">
          {soldOut ? (
            <Button size="sm" variant="outline" disabled className="w-full text-gray-400 text-xs border-gray-200 py-2 rounded-xl">
              Habis
            </Button>
          ) : line ? (
            <div className="w-full flex justify-center bg-[#F0FDFA] border border-[#99F6E4]/40 rounded-xl py-0.5 [&&_button]:bg-[#0369A1] [&&_button]:text-white [&&_button]:border-none [&&_button:hover]:bg-[#0D9488]">
              <QtyStepper
                qty={line.qty}
                label={product.name}
                onDec={() => setQty(id, line.qty - 1)}
                onInc={() => setQty(id, line.qty + 1)}
              />
            </div>
          ) : (
            <Button
              size="sm"
              onClick={() => add(product)}
              className="w-full bg-[#F0FDFA] hover:bg-[#0369A1] text-[#0369A1] hover:text-white border border-[#99F6E4] hover:border-transparent text-xs font-bold uppercase tracking-wider py-2.5 rounded-xl transition-all duration-200"
            >
              + KERANJANG
            </Button>
          )}
        </div>
      </div>

    </div>
  )
}