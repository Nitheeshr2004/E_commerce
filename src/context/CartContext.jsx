import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const stored = localStorage.getItem('cart-items')
    return stored ? JSON.parse(stored) : []
  })

  useEffect(() => {
    localStorage.setItem('cart-items', JSON.stringify(items))
  }, [items])

  const addItem = (product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((it) => it.id === product.id)
      if (existing) {
        return prev.map((it) =>
          it.id === product.id ? { ...it, quantity: it.quantity + quantity } : it,
        )
      }
      return [...prev, { ...product, quantity }]
    })
  }

  const updateQty = (id, quantity) => {
    setItems((prev) =>
      prev
        .map((it) => (it.id === id ? { ...it, quantity: Math.max(1, quantity) } : it))
        .filter((it) => it.quantity > 0),
    )
  }

  const removeItem = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id))
  }

  const totals = useMemo(() => {
    const subtotal = items.reduce((acc, it) => acc + it.price * it.quantity, 0)
    return { subtotal, count: items.reduce((acc, it) => acc + it.quantity, 0) }
  }, [items])

  const value = useMemo(
    () => ({ items, addItem, updateQty, removeItem, totals }),
    [items, totals],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

