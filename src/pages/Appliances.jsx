import { useMemo, useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const applianceTypes = Array.from(
  new Set(products.filter((p) => p.category === 'Appliances').map((p) => p.type)),
).sort()

export default function Appliances() {
  const [type, setType] = useState('')
  const [brand, setBrand] = useState('')

  // Get brands filtered by selected type - only show brands that have products in the selected appliance type
  const applianceBrands = useMemo(() => {
    const typeFiltered = type
      ? products.filter((p) => p.category === 'Appliances' && p.type === type)
      : products.filter((p) => p.category === 'Appliances')
    return Array.from(new Set(typeFiltered.map((p) => p.brand))).sort()
  }, [type])

  // Reset brand filter when type changes if the selected brand doesn't exist in the new type
  useEffect(() => {
    if (type && brand) {
      const brandExists = products.some(
        (p) => p.category === 'Appliances' && p.type === type && p.brand === brand,
      )
      if (!brandExists) {
        setBrand('')
      }
    }
  }, [type, brand])

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          p.category === 'Appliances' &&
          (!type || p.type === type) &&
          (!brand || p.brand === brand),
      ),
    [type, brand],
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-muted">Home appliances</p>
          <h1 className="text-2xl font-bold text-primary">Shop appliances</h1>
          <p className="text-sm text-muted">Smart TVs, refrigerators, ACs, kitchen & grooming essentials.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none"
          >
            <option value="">All types</option>
            {applianceTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none"
          >
            <option value="">All brands</option>
            {applianceBrands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              setBrand('')
              setType('')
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
            No appliances found.
          </div>
        )}
      </div>
    </div>
  )
}

