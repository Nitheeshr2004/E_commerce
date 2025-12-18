import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist()
  const { addItem } = useCart()

  if (!wishlist.length) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-primary text-lg font-semibold">Your wishlist is empty.</p>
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
          <p className="text-xs uppercase tracking-[0.25em] text-muted">Saved</p>
          <h1 className="text-2xl font-bold text-primary">Wishlist</h1>
        </div>
        <Link to="/products" className="text-sm font-semibold text-accent">
          Continue shopping
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {wishlist.map((item) => (
          <div key={item.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="h-44 overflow-hidden rounded-t-2xl bg-slate-100">
              <img src={item.images?.[0]} alt={item.name} className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-4">
              <p className="text-sm text-muted">{item.brand}</p>
              <Link to={`/products/${item.id}`} className="text-lg font-semibold text-primary">
                {item.name}
              </Link>
              <p className="text-sm font-bold text-primary">${item.price?.toFixed(2)}</p>
              <div className="mt-auto flex items-center gap-2">
                <button
                  onClick={() => addItem(item, 1)}
                  className="flex-1 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-slate-900 transition"
                >
                  Add to cart
                </button>
                <button
                  onClick={() => toggleWishlist(item)}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-primary hover:bg-slate-50 transition"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

