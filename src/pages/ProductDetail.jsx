import { useParams, Link } from 'react-router-dom'
import RatingStars from '../components/RatingStars'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useCompare } from '../context/CompareContext'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)
  const { addItem } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const { toggleCompare, isCompared } = useCompare()

  if (!product) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-muted">Product not found.</p>
        <Link to="/products" className="mt-4 inline-block text-sm font-semibold text-accent">
          Back to products
        </Link>
      </div>
    )
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id)

  return (
    <div className="space-y-10">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
            <img src={product.images[0]} alt={product.name} className="h-96 w-full object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {product.images.map((img) => (
              <div key={img} className="overflow-hidden rounded-xl border border-slate-100">
                <img src={img} alt={product.name} className="h-24 w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-primary">
            {product.category}
          </div>
          <h1 className="text-3xl font-bold text-primary">{product.name}</h1>
          <RatingStars rating={product.rating} />
          <p className="text-muted">{product.description}</p>
          <p className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => addItem(product, 1)}
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-900"
            >
              Add to Cart
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              className={`rounded-full px-6 py-3 text-sm font-semibold transition ${
                isWishlisted(product.id)
                  ? 'border border-red-200 bg-red-50 text-red-500'
                  : 'border border-slate-200 text-primary hover:bg-slate-50'
              }`}
            >
              {isWishlisted(product.id) ? 'Saved to Wishlist' : 'Save to Wishlist'}
            </button>
            <button
              onClick={() => toggleCompare(product)}
              className={`rounded-full px-6 py-3 text-sm font-semibold transition ${
                isCompared(product.id)
                  ? 'border border-accent bg-accent/10 text-primary'
                  : 'border border-slate-200 text-primary hover:bg-slate-50'
              }`}
            >
              {isCompared(product.id) ? 'In Compare' : 'Add to Compare'}
            </button>
            <Link
              to="/products"
              className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-primary transition hover:bg-slate-50"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-primary">You may also like</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.slice(0, 3).map((item) => (
              <Link
                key={item.id}
                to={`/products/${item.id}`}
                className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-1"
              >
                <div className="h-36 overflow-hidden rounded-xl bg-slate-100">
                  <img src={item.images[0]} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="mt-3 space-y-1">
                  <p className="text-sm text-muted">{item.category}</p>
                  <p className="font-semibold text-primary">{item.name}</p>
                  <p className="text-sm font-bold text-primary">${item.price.toFixed(2)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

