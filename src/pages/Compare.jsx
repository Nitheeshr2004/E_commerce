import { Link } from 'react-router-dom'
import { useCompare } from '../context/CompareContext'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

export default function Compare() {
  const { compareList, toggleCompare, max } = useCompare()
  const { addItem } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  if (!compareList.length) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-primary text-lg font-semibold">No products to compare.</p>
        <Link to="/products" className="mt-4 inline-block text-sm font-semibold text-accent">
          Browse products
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-muted">Compare</p>
          <h1 className="text-2xl font-bold text-primary">Side-by-side products</h1>
          <p className="text-sm text-muted">
            Select up to {max} products to compare specs, price, and ratings.
          </p>
        </div>
        <Link to="/products" className="text-sm font-semibold text-accent">
          Add more products
        </Link>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Product
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Brand
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Category
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Price
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Rating
              </th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {compareList.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/50">
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-16 w-16 overflow-hidden rounded-xl bg-slate-100">
                      <img src={item.images?.[0]} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                    <Link to={`/products/${item.id}`} className="font-semibold text-primary">
                      {item.name}
                    </Link>
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-muted">{item.brand}</td>
                <td className="px-4 py-4 text-sm text-muted">{item.category}</td>
                <td className="px-4 py-4 text-sm font-bold text-primary">${item.price?.toFixed(2)}</td>
                <td className="px-4 py-4 text-sm text-muted">{item.rating}</td>
                <td className="px-4 py-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => addItem(item, 1)}
                      className="rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-900 transition"
                    >
                      Add to cart
                    </button>
                    <button
                      onClick={() => toggleWishlist(item)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                        isWishlisted(item.id)
                          ? 'border border-red-200 text-red-500 bg-red-50'
                          : 'border border-slate-200 text-primary bg-white hover:bg-slate-50'
                      }`}
                    >
                      {isWishlisted(item.id) ? 'Wishlisted' : 'Add to wishlist'}
                    </button>
                    <button
                      onClick={() => toggleCompare(item)}
                      className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-muted hover:bg-slate-50 transition"
                    >
                      Remove
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

