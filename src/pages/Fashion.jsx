import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const segments = [
  { key: 'Men Fashion', label: 'Men' },
  { key: 'Women Fashion', label: 'Women' },
  { key: 'Kids Fashion', label: 'Kids' },
]

const typesBySegment = {
  'Men Fashion': ['T-Shirts', 'Shirts', 'Pants', 'Trousers', 'Shoes'],
  'Women Fashion': ['T-Shirts', 'Shirts', 'Pants', 'Tops', 'Bottoms', 'Kurti', 'Shoes'],
  'Kids Fashion': ['T-Shirts', 'Shirts', 'Pants', 'Shoes'],
}

export default function Fashion() {
  const [segment, setSegment] = useState('Men Fashion')
  const [type, setType] = useState('')
  const [brand, setBrand] = useState('')

  // Get brands filtered by selected segment and type - only show brands that have products in the selected filters
  const brands = useMemo(() => {
    const segmentFiltered = products.filter((p) => p.category === segment)
    const typeFiltered = type ? segmentFiltered.filter((p) => p.type === type) : segmentFiltered
    return Array.from(new Set(typeFiltered.map((p) => p.brand))).sort()
  }, [segment, type])

  const data = useMemo(
    () => products.filter((p) => p.category === segment && (!type || p.type === type) && (!brand || p.brand === brand)),
    [segment, type, brand],
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-muted">Fashion</p>
          <h1 className="text-2xl font-bold text-primary">{segments.find((s) => s.key === segment)?.label} styles</h1>
          <p className="text-sm text-muted">Browse {segment} across tops, bottoms, footwear, and more.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {segments.map((s) => (
            <button
              key={s.key}
              onClick={() => {
                setSegment(s.key)
                setType('')
                setBrand('')
              }}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                segment === s.key ? 'border-accent bg-accent/10 text-primary' : 'border-slate-200 bg-white text-muted hover:bg-slate-50'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setType('')}
            className={`rounded-full border px-3 py-1 text-sm font-semibold transition ${
              type === '' ? 'border-accent bg-accent/10 text-primary' : 'border-slate-200 bg-white text-muted hover:bg-slate-50'
            }`}
          >
            All Types
          </button>
          {typesBySegment[segment].map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`rounded-full border px-3 py-1 text-sm font-semibold transition ${
                type === t ? 'border-accent bg-accent/10 text-primary' : 'border-slate-200 bg-white text-muted hover:bg-slate-50'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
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
        <button
          onClick={() => {
            setType('')
            setBrand('')
          }}
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-muted hover:bg-slate-50 transition"
        >
          Clear
        </button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {data.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-muted">
            No items found.
          </div>
        )}
      </div>
    </div>
  )
}

