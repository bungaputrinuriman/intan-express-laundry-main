import { Container } from '@tokoqu/ui'
import { StoreHeader } from '@/components/layout/StoreHeader'
import { CartProvider } from '@/lib/cart-store'
import { siteConfig } from '@/config/site.config'

export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <StoreHeader />
      <Container className="min-h-dvh py-4 md:py-8">{children}</Container>

      <footer className="bg-[#042F2E] text-white/90 border-t-4 border-[#F97316] py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="font-display text-white font-bold text-lg">
            {siteConfig.businessName}
          </p>
          <p className="text-white/60 text-sm mt-1 max-w-md mx-auto">
            {siteConfig.tagline}
          </p>
          <div className="mt-4 pt-4 border-t border-white/10">
            <p className="text-white/30 text-xs">
              © {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </CartProvider>
  )
}