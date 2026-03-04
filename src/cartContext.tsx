import { createContext, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Session } from './types'

export type CartLine = {
  id: string
  productId: string
  name: string
  quantity: number
  unitPrice: number
}

type CartContextValue = {
  lines: CartLine[]
  addLine: (line: Omit<CartLine, 'id'>) => void
  clear: () => void
  total: number
  sessionMeta?: Pick<Session, 'tenantId' | 'sessionAlias'>
}

const CartContext = createContext<CartContextValue | null>(null)

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}

export function CartProvider({
  children,
  sessionMeta,
}: {
  children: ReactNode
  sessionMeta?: Pick<Session, 'tenantId' | 'sessionAlias'>
}) {
  const [lines, setLines] = useState<CartLine[]>([])

  const addLine: CartContextValue['addLine'] = (line) => {
    const idSeed = Math.random().toString(36).slice(2, 8)
    setLines((prev) => {
      const existing = prev.find(
        (l) => l.productId === line.productId && l.unitPrice === line.unitPrice,
      )
      if (existing) {
        return prev.map((l) =>
          l.id === existing.id
            ? { ...l, quantity: l.quantity + line.quantity }
            : l,
        )
      }
      return [
        ...prev,
        {
          ...line,
          id: `line-${line.productId}-${idSeed}`,
        },
      ]
    })
  }

  const clear = () => setLines([])

  const total = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity * l.unitPrice, 0),
    [lines],
  )

  const value: CartContextValue = {
    lines,
    addLine,
    clear,
    total,
    sessionMeta,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

