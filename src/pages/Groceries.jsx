import { useMemo, useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

// Get unique grocery types
const groceryTypes = Array.from(
  new Set(products.filter((p) => p.category === 'Groceries').map((p) => p.type)),
).sort()

export default function Groceries() {
  const [type, setType] = useState('')
  const [brand, setBrand] = useState('')
  const [priceRange, setPriceRange] = useState('')

  // Get all brands that have grocery products (filtered by type if selected)
  const brands = useMemo(() => {
    const typeFiltered = type
      ? products.filter((p) => p.category === 'Groceries' && p.type === type)
      : products.filter((p) => p.category === 'Groceries')
    return Array.from(new Set(typeFiltered.map((p) => p.brand))).sort()
  }, [type])

  // Reset brand filter when type changes if the selected brand doesn't exist in the new type
  useEffect(() => {
    if (type && brand) {
      const brandExists = products.some(
        (p) => p.category === 'Groceries' && p.type === type && p.brand === brand,
      )
      if (!brandExists) {
        setBrand('')
      }
    }
  }, [type, brand])

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (p.category !== 'Groceries') return false
      if (type && p.type !== type) return false
      if (brand && p.brand !== brand) return false
      if (priceRange) {
        const [min, maxRaw] = priceRange.split('-')
        const minVal = Number(min)
        if (maxRaw?.includes('+')) {
          if (p.price < minVal) return false
        } else {
          const maxVal = Number(maxRaw)
          if (p.price < minVal || p.price > maxVal) return false
        }
      }
      return true
    })
  }, [type, brand, priceRange])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-muted">Fresh groceries</p>
          <h1 className="text-2xl font-bold text-primary">Shop groceries</h1>
          <p className="text-sm text-muted">Fresh produce, essentials, and daily needs delivered to your door.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {groceryTypes.length > 0 && (
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none"
            >
              <option value="">All Types</option>
              {groceryTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          )}
          {brands.length > 0 && (
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none"
            >
              <option value="">All Brands</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          )}
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none"
          >
            <option value="">Any Price</option>
            <option value="0-10">Under $10</option>
            <option value="10-25">$10 - $25</option>
            <option value="25-50">$25 - $50</option>
            <option value="50-100">$50 - $100</option>
            <option value="100+">Above $100</option>
          </select>
          <button
            onClick={() => {
              setType('')
              setBrand('')
              setPriceRange('')
            }}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-muted hover:bg-slate-50 transition"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-muted">
            No groceries found.
          </div>
        )}
      </div>
    </div>
  )
}

