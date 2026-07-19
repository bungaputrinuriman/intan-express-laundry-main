'use client'

import { useMemo, useState } from 'react'
import { LuSearch, LuX, LuLayers, LuBed, LuWeight, LuShirt, LuSparkles, LuPackage } from 'react-icons/lu'
import { Input, LoadingState, ErrorState } from '@tokoqu/ui'
import { cn } from '@tokoqu/shared/utils'
import { useDisclosure, useAsync } from '@tokoqu/shared/hooks'
import type { Product } from '@tokoqu/shared/types'
import { storefront } from '@/lib/storefront'
import { ProductCard } from './ProductCard'
import { ProductDrawer } from './ProductDrawer'

const ALL = 'Semua'

const CATEGORY_ICONS: Record<string, { icon: React.ReactNode; label: string }> = {
  'Semua': { icon: <LuLayers className="w-4 h-4" />, label: 'Semua' },
  'Laundry Reguler': { icon: <LuWeight className="w-4 h-4" />, label: 'Kiloan' },
  'Laundry Khusus': { icon: <LuSparkles className="w-4 h-4" />, label: 'Khusus' },
  'Laundry Bedding': { icon: <LuBed className="w-4 h-4" />, label: 'Bedding' },
  'Laundry Kiloan': { icon: <LuWeight className="w-4 h-4" />, label: 'Kiloan' },
  'Laundry Satuan': { icon: <LuShirt className="w-4 h-4" />, label: 'Satuan' },
  'Perawatan Khusus': { icon: <LuSparkles className="w-4 h-4" />, label: 'Perawatan' },
  'Lainnya': { icon: <LuPackage className="w-4 h-4" />, label: 'Lainnya' },
}

function categoriesOf(items: Product[]): string[] {
  const seen: string[] = []
  for (const p of items) {
    const c = p.category || 'Lainnya'
    if (!seen.includes(c)) seen.push(c)
  }
  return [ALL, ...seen]
}

export function CatalogGrid() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>(ALL)
  const detail = useDisclosure()
  const [active, setActive] = useState<Product | null>(null)

  const { data, loading, error, reload } = useAsync(() => storefront.listProducts())
  const products = useMemo(() => data ?? [], [data])

  const categories = useMemo(() => categoriesOf(products), [products])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      const inCategory = category === ALL || (p.category || 'Lainnya') === category
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.description?.toLowerCase().includes(q) ?? false)
      return inCategory && matchesQuery
    })
  }, [products, query, category])

  function openDetail(product: Product) {
    setActive(product)
    detail.open()
  }

  const clearSearch = () => setQuery('')

  if (loading) return <LoadingState label="Memuat produk…" />
  if (error) return <ErrorState description={error} onRetry={reload} />

  return (
    <div className="space-y-6">
      
      <div className="relative">
        <div className="relative group">

          {/* ICON SEARCH — DIPISAHKAN DARI GROUP */}
  <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-[#0369A1]">
    <LuSearch className="w-4 h-4" />
  </div>
  
  <Input
    type="search"
    inputMode="search"
    aria-label="Cari produk"
    placeholder="Cari produk layanan laundry..."
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    className="w-full pl-11 pr-12 py-3 rounded-xl border-[#99F6E4] bg-white text-[#042F2E] placeholder:text-[#0D9488]/50 focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 transition-all duration-300 shadow-sm hover:shadow-md"
  />
  
  {query && (
    <button
      onClick={clearSearch}
      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-1 rounded-full hover:bg-[#F0FDFA] transition-colors text-[#0D9488] hover:text-[#042F2E]"
    >
      <LuX className="w-4 h-4" />
    </button>
  )}
</div>
      </div>

      <nav
        aria-label="Kategori produk"
        className="no-scrollbar flex gap-2 overflow-x-auto pb-2"
      >
        {categories.map((c) => {
          const selected = c === category
          const catInfo = CATEGORY_ICONS[c] || { icon: <LuPackage className="w-4 h-4" />, label: c }
          
          return (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={selected}
              className={cn(
                'flex items-center gap-2 shrink-0 whitespace-nowrap px-4 py-2.5 rounded-lg text-xs font-semibold transition-all duration-300',
                selected
                  ? 'bg-gradient-to-r from-[#0369A1] to-[#0D9488] text-white shadow-md shadow-teal-200/50'
                  : 'bg-white border border-[#99F6E4] text-[#0D9488] hover:bg-[#F0FDFA] hover:border-[#0369A1]/30',
              )}
            >
              <span className={cn(
                'transition-colors',
                selected ? 'text-white' : 'text-[#0D9488] group-hover:text-[#0369A1]'
              )}>
                {catInfo.icon}
              </span>
              {catInfo.label}
            </button>
          )
        })}
      </nav>

      {/* ===== HEADER GRID ===== */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="font-display text-[#042F2E] text-lg font-bold">
            Layanan Laundry
          </h3>
          <span className="text-[10px] font-medium text-[#0D9488] bg-[#F0FDFA] px-2.5 py-0.5 rounded-full border border-[#99F6E4]">
            {visible.length} produk
          </span>
        </div>
        {query && (
          <span className="text-[10px] text-[#0D9488] font-medium">
            Hasil: "{query}"
          </span>
        )}
      </div>

      {/* ===== GRID PRODUK ===== */}
      {visible.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 bg-[#F0FDFA] rounded-full flex items-center justify-center text-3xl mb-4">
            <LuSearch className="w-8 h-8 text-[#0D9488]" />
          </div>
          <p className="text-[#0D9488] font-medium">Produk tidak ditemukan</p>
          <p className="text-[#0D9488]/60 text-sm mt-1">Coba kata kunci lain atau lihat kategori lain</p>
          <button
            onClick={() => { setQuery(''); setCategory(ALL) }}
            className="mt-4 text-[#0369A1] text-sm font-semibold hover:underline"
          >
            Reset filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} onOpenDetail={openDetail} />
          ))}
        </div>
      )}

      <ProductDrawer product={active} open={detail.isOpen} onClose={detail.close} />
    </div>
  )
}