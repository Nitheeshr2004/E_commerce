export default function FiltersBar({ categories, brands, filters, onChange }) {
  const handle = (key, value) => {
    onChange({ ...filters, [key]: value })
  }

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
      <input
        type="text"
        placeholder="Search products..."
        value={filters.search}
        onChange={(e) => handle('search', e.target.value)}
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none md:max-w-xs"
      />
      <div className="flex flex-wrap gap-3">
        <select
          value={filters.category}
          onChange={(e) => handle('category', e.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={filters.brand}
          onChange={(e) => handle('brand', e.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none"
        >
          <option value="">All Brands</option>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        <select
          value={filters.price}
          onChange={(e) => handle('price', e.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none"
        >
          <option value="">Any Price</option>
          <option value="0-100">Under $100</option>
          <option value="100-250">$100 - $250</option>
          <option value="250-500">$250 - $500</option>
          <option value="500+">Above $500</option>
        </select>

        <select
          value={filters.rating}
          onChange={(e) => handle('rating', e.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none"
        >
          <option value="">Any Rating</option>
          <option value="4.5">4.5 & up</option>
          <option value="4.0">4.0 & up</option>
          <option value="3.5">3.5 & up</option>
        </select>
      </div>
    </div>
  )
}

