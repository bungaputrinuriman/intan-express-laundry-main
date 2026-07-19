'use client'

import { createContext, useContext, useMemo, useReducer, useEffect } from 'react'
import type { Product } from '@tokoqu/shared/types'

/**
 * Cart store — template-owned and independent from ekatalog-direct.
 * Supports per-line quantity and an optional free-text note (catatan), so the
 * same product with a different note becomes a separate line. Persisted to its
 * own localStorage key.
 */
export interface CartLine {
  /** Composite key: `${productId}::${note}` — see lineKey(). */
  id: string
  product: Product
  qty: number
  note?: string
}

interface CartState {
  lines: CartLine[]
}

type CartAction =
  | { type: 'add'; product: Product; qty?: number; note?: string }
  | { type: 'setQty'; lineId: string; qty: number }
  | { type: 'updateNote'; lineId: string; note: string }
  | { type: 'remove'; lineId: string }
  | { type: 'clear' }
  | { type: 'hydrate'; state: CartState }

const STORAGE_KEY = 'ekatalog-faraway-cart'

/** Build the composite line key for a product + optional note. */
export function lineKey(productId: string, note?: string): string {
  return `${productId}::${(note ?? '').trim()}`
}

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add': {
      const note = action.note?.trim() || undefined
      const id = lineKey(action.product.id, note)
      const qty = action.qty ?? 1
      const existing = state.lines.find((l) => l.id === id)
      if (existing) {
        return {
          lines: state.lines.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l)),
        }
      }
      return { lines: [...state.lines, { id, product: action.product, qty, note }] }
    }
    case 'setQty':
      return {
        lines: state.lines
          .map((l) => (l.id === action.lineId ? { ...l, qty: action.qty } : l))
          .filter((l) => l.qty > 0),
      }
    case 'updateNote':
      return {
        lines: state.lines.map((l) =>
          l.id === action.lineId
            ? { ...l, note: action.note.trim() || undefined, id: lineKey(l.product.id, action.note) }
            : l,
        ),
      }
    case 'remove':
      return { lines: state.lines.filter((l) => l.id !== action.lineId) }
    case 'clear':
      return { lines: [] }
    case 'hydrate':
      return action.state
    default:
      return state
  }
}

interface CartContextValue {
  lines: CartLine[]
  totalItems: number
  totalPrice: number
  add: (product: Product, qty?: number, note?: string) => void
  setQty: (lineId: string, qty: number) => void
  updateNote: (lineId: string, note: string) => void
  remove: (lineId: string) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { lines: [] })

  // Hydrate from localStorage after mount (SSR-safe). Back-fill `id` for carts
  // persisted by an earlier version of the store.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as CartState
      const lines = (parsed.lines ?? []).map((l) => ({
        ...l,
        id: l.id ?? lineKey(l.product.id, l.note),
      }))
      dispatch({ type: 'hydrate', state: { lines } })
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const value = useMemo<CartContextValue>(() => {
    const totalItems = state.lines.reduce((sum, l) => sum + l.qty, 0)
    const totalPrice = state.lines.reduce((sum, l) => sum + l.qty * l.product.price, 0)
    return {
      lines: state.lines,
      totalItems,
      totalPrice,
      add: (product, qty, note) => dispatch({ type: 'add', product, qty, note }),
      setQty: (lineId, qty) => dispatch({ type: 'setQty', lineId, qty }),
      updateNote: (lineId, note) => dispatch({ type: 'updateNote', lineId, note }),
      remove: (lineId) => dispatch({ type: 'remove', lineId }),
      clear: () => dispatch({ type: 'clear' }),
    }
  }, [state])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within <CartProvider>')
  return ctx
}
