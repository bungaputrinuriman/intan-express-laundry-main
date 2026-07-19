import { createStorefront } from '@tokoqu/shared/storefront'
import { siteConfig } from '@/config/site.config'
import { products } from '@/data/products'

/**
 * Storefront data source for this template. Talks to `/public/<slug>/*` on the
 * Go backend when NEXT_PUBLIC_API_URL is set; otherwise serves the local
 * `data/products.ts` so the site runs with no backend. Single swap point —
 * components depend only on this.
 */
export const storefront = createStorefront({
  slug: siteConfig.slug,
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
  fallback: { products },
})
