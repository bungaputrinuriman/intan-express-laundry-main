import Image from 'next/image'
import type { IconType } from 'react-icons'
import { LuShirt, LuFootprints, LuShoppingBag, LuWatch, LuPackage } from 'react-icons/lu'
import { cn } from '@tokoqu/shared/utils'

type Aspect = 'square' | 'portrait' | 'landscape'

interface ProductImageProps {
  src?: string
  alt: string
  category?: string
  /** Box shape. Cards use 'portrait', the drawer uses 'landscape'. */
  aspect?: Aspect
  /** Eager-load above-the-fold images (hero, drawer). Defaults to lazy. */
  priority?: boolean
  /** Responsive sizes hint so the browser fetches the right resolution. */
  sizes?: string
  /** Extra classes for the box (e.g. fixed thumbnail size). */
  className?: string
}

const ASPECT_CLASS: Record<Aspect, string> = {
  square: 'aspect-square',
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[4/3]',
}

/** Icon fallback per catalog category when a product has no photo. */
const CATEGORY_ICON: Record<string, IconType> = {
  Atasan: LuShirt,
  Bawahan: LuShirt,
  Aksesoris: LuWatch,
  Sepatu: LuFootprints,
  Tas: LuShoppingBag,
}

/**
 * Product image with a fixed-ratio box (prevents layout shift on slow phones).
 * Renders an optimized, lazy `next/image` when a URL is present, otherwise a
 * clean gradient tile with a large category icon.
 */
export function ProductImage({
  src,
  alt,
  category,
  aspect = 'square',
  priority = false,
  sizes = '200px',
  className,
}: ProductImageProps) {
  return (
    <div
      className={cn(
        'relative shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-surface-muted)]',
        ASPECT_CLASS[aspect],
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? 'eager' : 'lazy'}
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--color-surface-muted)] to-[var(--color-border)] text-[var(--color-foreground-muted)]">
          {(() => {
            const Icon = (category && CATEGORY_ICON[category]) || LuPackage
            return <Icon aria-hidden className="h-2/5 w-2/5 opacity-70" />
          })()}
        </div>
      )}
    </div>
  )
}
