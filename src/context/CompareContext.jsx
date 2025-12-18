import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CompareContext = createContext(null)
const STORAGE_KEY = 'compare-items'
const MAX_COMPARE = 4

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (err) {
    console.warn('Compare parse error', err)
    return []
  }
}

export function CompareProvider({ children }) {
  const [compareList, setCompareList] = useState(load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(compareList))
  }, [compareList])

  const toggleCompare = (product) => {
    setCompareList((prev) => {
      const exists = prev.find((item) => item.id === product.id)
      if (exists) {
        return prev.filter((item) => item.id !== product.id)
      }
      if (prev.length >= MAX_COMPARE) {
        return [...prev.slice(1), product] // keep size bounded
      }
      return [...prev, product]
    })
  }

  const isCompared = (id) => compareList.some((item) => item.id === id)

  const value = useMemo(
    () => ({
      compareList,
      toggleCompare,
      isCompared,
      max: MAX_COMPARE,
    }),
    [compareList],
  )

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
}

export function useCompare() {
  const ctx = useContext(CompareContext)
  if (!ctx) throw new Error('useCompare must be used within CompareProvider')
  return ctx
}

