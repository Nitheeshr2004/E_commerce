import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import FiltersBar from '../components/FiltersBar'
import ProductCard from '../components/ProductCard'
import { categories, products } from '../data/products'

export default function Products() {
  const [params, setParams] = useSearchParams()
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    price: '',
    rating: '',
    brand: '',
  })

  useEffect(() => {
    const urlCategory = params.get('category') || ''
    const scope = params.get('scope') || ''
    if (urlCategory) {
      setFilters((prev) => ({ ...prev, category: urlCategory }))
    }
    if (scope === 'phones') {
      setFilters((prev) => ({ ...prev, category: 'Phones' }))
    }
    if (scope === 'electronics') {
      setFilters((prev) => ({ ...prev, category: '' }))
    }
  }, [params])

  const brands = Array.from(new Set(products.map((p) => p.brand))).sort()

  const electronicsCategories = ['Phones', 'Tablets', 'Laptops', 'Wearables', 'Appliances']

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(filters.search.toLowerCase())
      const scope = params.get('scope') || ''
      const matchesScope =
        scope === 'electronics'
          ? electronicsCategories.includes(p.category) && !['Men Fashion', 'Women Fashion', 'Kids Fashion', 'Groceries'].includes(p.category)
          : scope === 'phones'
            ? p.category === 'Phones'
            : true
      const matchesCategory = filters.category ? p.category === filters.category : true
      const matchesBrand = filters.brand ? p.brand === filters.brand : true
      const matchesRating = filters.rating ? p.rating >= Number(filters.rating) : true
      const matchesPrice = (() => {
        if (!filters.price) return true
        const [min, maxRaw] = filters.price.split('-')
        const minVal = Number(min)
        if (maxRaw?.includes('+')) return p.price >= minVal
        const maxVal = Number(maxRaw)
        return p.price >= minVal && p.price <= maxVal
      })()
      return matchesSearch && matchesCategory && matchesBrand && matchesRating && matchesPrice && matchesScope
    })
  }, [filters, params])

  const quickCategories = ['Phones', 'Tablets', 'Laptops', 'Wearables', 'Appliances', 'Men Fashion', 'Women Fashion', 'Kids Fashion']

  const handleQuickCat = (cat) => {
    setFilters((prev) => ({ ...prev, category: cat }))
    setParams({ category: cat })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.25em] text-muted">Shop</p>
        <h1 className="text-2xl font-bold text-primary">All products</h1>
        <p className="text-sm text-muted">Filter by category, brand, price, and rating.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {quickCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleQuickCat(cat)}
            className={`rounded-full border px-3 py-1 text-sm font-semibold transition ${
              filters.category === cat
                ? 'border-accent bg-accent/10 text-primary'
                : 'border-slate-200 bg-white text-muted hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
        <button
          onClick={() => handleQuickCat('')}
          className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-semibold text-muted hover:bg-slate-50"
        >
          Clear
        </button>
      </div>

      <FiltersBar categories={categories} brands={brands} filters={filters} onChange={setFilters} />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-muted">
            No products match these filters.
          </div>
        )}
      </div>
    </div>
  )
}

