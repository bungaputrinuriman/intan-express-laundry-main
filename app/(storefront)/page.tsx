'use client'

import Image from 'next/image'
import { siteConfig } from '@/config/site.config'
import { CatalogGrid } from '@/features/catalog/CatalogGrid'
import { CartBar } from '@/features/cart/CartBar'
import { LocationSection } from '@/features/location/LocationSection'

export default function HomePage() {
  return (
    <>
      <section className="relative -mx-4 -mt-4 flex min-h-[55svh] sm:min-h-[62svh] items-center justify-center overflow-hidden bg-gradient-to-br from-[#0369A1] to-[#0D9488]">
        
        {siteConfig.coverImage ? (
          <>
            <Image
              src={siteConfig.coverImage}
              alt={siteConfig.businessName}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-60 brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#042F2E]/60 via-[#0369A1]/40 to-transparent" />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#0369A1] to-[#0D9488]" />
        )}

        <div className="relative w-full px-5 text-center z-10">
          <div className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm text-white/90 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/25 mb-2 sm:mb-3">
            ⚡ Laundry Kilat & Higienis
          </div>
          
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-white drop-shadow-lg">
            {siteConfig.businessName}
          </h1>
          
          <p className="mt-1.5 sm:mt-2 max-w-md mx-auto text-xs sm:text-sm md:text-base leading-relaxed text-white/80">
            {siteConfig.tagline}
          </p>

          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 mt-4 bg-white hover:bg-slate-100 text-[#0369A1] font-bold text-sm px-6 py-2.5 rounded-lg transition-all hover:shadow-lg hover:shadow-white/30 active:scale-95"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              className="w-5 h-5 fill-[#25D366]"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm6.59-4.846c1.66.986 3.292 1.478 5.352 1.48 5.534 0 10.038-4.502 10.04-10.04.002-2.684-1.04-5.207-2.93-7.098C17.164 1.605 14.643.56 11.961.558 6.43.558 1.922 5.06 1.92 10.59c-.001 1.97.49 3.494 1.405 5.06l-.927 3.387 3.465-.91c1.5.8 2.67 1.14 4.19 1.134zm9.96-6.058c-.266-.134-1.58-.78-1.822-.867-.243-.088-.419-.133-.596.134-.176.265-.685.867-.84 1.044-.154.177-.309.199-.575.065-.266-.134-1.124-.414-2.141-1.322-.792-.707-1.327-1.58-1.482-1.846-.155-.266-.016-.41.117-.542.121-.12.266-.31.4-.464.133-.155.177-.265.266-.443.089-.177.044-.332-.022-.464-.067-.134-.596-1.437-.817-1.967-.215-.518-.432-.447-.595-.456-.153-.008-.33-.009-.508-.009s-.464.067-.707.31c-.243.243-.93.907-.93 2.214 0 1.307.95 2.568 1.084 2.746.133.177 1.87 2.854 4.53 4.004.634.273 1.13.437 1.514.559.637.203 1.216.174 1.674.106.51-.076 1.58-.646 1.802-1.238.22-.593.22-1.102.155-1.208-.066-.106-.242-.17-.508-.304z"/>
            </svg>
            Order via WhatsApp
          </a>
        </div>
      </section>

      <div className="px-3 sm:px-4 -mt-10 relative z-20">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-sky-600 to-teal-600 rounded-2xl shadow-xl shadow-slate-950/10 border-4 border-white">
          <div className="p-3.5 sm:p-6 md:p-8 flex flex-row flex-nowrap items-center justify-between gap-3 sm:gap-6">
            
            <div className="flex-1 text-left min-w-0">
              <div className="inline-flex items-center gap-1 bg-amber-400 text-slate-950 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded mb-1 sm:mb-2.5 shadow-sm whitespace-nowrap">
                <span>🔥</span> EXPRESS KILAT TERSEDIA
              </div>
              <h3 className="text-white font-black text-sm sm:text-2xl md:text-3xl tracking-tight leading-tight">
                Makin Banyak, <span className="text-amber-300">Makin Hemat!</span>
              </h3>
              <p className="text-sky-100 text-[10px] sm:text-xs md:text-sm leading-normal max-w-xl mt-0.5 sm:mt-2 opacity-90 block">
                Nikmati hasil cuci bersih maksimal, higienis, dan super wangi dengan harga terbaik.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-2 sm:p-4 flex flex-col items-center justify-center gap-1.5 sm:gap-2 shrink-0 min-w-[105px] sm:min-w-[170px] text-center">
              <div className="space-y-0.5">
                <p className="text-[8px] sm:text-[10px] text-sky-200 font-extrabold uppercase tracking-widest leading-none">
                  Spesial Kuantitas
                </p>
                <h4 className="text-white text-xs sm:text-base md:text-xl font-black tracking-tight whitespace-nowrap">
                  Cuci &gt; 10 Kg
                </h4>
              </div>
              
              <div className="bg-amber-400 text-slate-950 font-black text-[9px] sm:text-xs md:text-sm px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-md sm:rounded-lg shadow-md uppercase tracking-tight flex items-center gap-0.5 sm:gap-1 whitespace-nowrap">
                <span>🎁</span> Gratis 1 Kg
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 sm:mt-10 mb-4 flex items-baseline justify-between border-b border-[#99F6E4]/40 pb-2 px-3 sm:px-4">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-800">
          🧺 Paket Laundry
        </h2>
        <span className="text-[#0D9488] text-[10px] sm:text-xs font-medium">
          Pilih &amp; pesan
        </span>
      </div>
      <CatalogGrid />
      <LocationSection />
      <CartBar />
    </>
  )
}