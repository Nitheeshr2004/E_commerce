import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const WishlistContext = createContext(null)
const STORAGE_KEY = 'wishlist-items'

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (err) {
    console.warn('Wishlist parse error', err)
    return []
  }
}

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist))
  }, [wishlist])

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id)
      if (exists) {
        return prev.filter((item) => item.id !== product.id)
      }
      const { id, name, price, images, rating, category, brand } = product
      return [...prev, { id, name, price, images, rating, category, brand }]
    })
  }

  const isWishlisted = (id) => wishlist.some((item) => item.id === id)

  const value = useMemo(
    () => ({
      wishlist,
      toggleWishlist,
      isWishlisted,
      count: wishlist.length,
    }),
    [wishlist],
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider')
  return ctx
}

