'use client'

import Link from 'next/link'
import { LuShoppingCart } from 'react-icons/lu'
import { GiWashingMachine } from 'react-icons/gi'
import { Navbar } from '@tokoqu/ui'
import { siteConfig } from '@/config/site.config'
import { useCart } from '@/lib/cart-store'

export function StoreHeader() {
  const { totalItems } = useCart()

  return (
    <Navbar>
      <Link href="/" className="flex items-center gap-2.5 group">
        <div className="relative w-9 h-9 md:w-11 md:h-11 bg-gradient-to-br from-[#0369A1] to-[#0D9488] rounded-lg flex items-center justify-center text-white shadow-md shadow-teal-200/50 transition-transform group-hover:scale-105 duration-300">
          <GiWashingMachine className="w-5 h-5 md:w-6 md:h-6" />
        </div>
        
        <div className="flex flex-col">
          <span className="font-display font-bold text-base md:text-xl tracking-tight leading-tight bg-gradient-to-r from-[#0369A1] via-[#0D9488] to-[#14B8A6] bg-clip-text text-transparent">
            {siteConfig.businessName}
          </span>
        </div>
      </Link>
      
      <div className="flex items-center gap-5">
        <Link href="/cart" aria-label="Lihat keranjang" className="relative p-1">
          <LuShoppingCart className="h-6 w-6" />
          {totalItems > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center bg-[var(--accent,var(--color-brand))] px-1 text-xs font-bold text-white tabular-nums">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </Navbar>
  )
}