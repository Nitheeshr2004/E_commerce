import { Link } from 'react-router-dom'
import RatingStars from './RatingStars'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useCompare } from '../context/CompareContext'

const FALLBACK_IMAGES = {
  Phones:
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
  Tablets:
    'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=800&q=80',
  Laptops:
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
  Wearables:
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
  Appliances:
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
  'Men Fashion':
    'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=800&q=80',
  'Women Fashion':
    'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
  'Kids Fashion':
    'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
}

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const { toggleCompare, isCompared } = useCompare()

  const primaryImage = product.images?.[0]
  const fallbackImage = FALLBACK_IMAGES[product.category] || FALLBACK_IMAGES.Phones

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card transition hover:-translate-y-1">
      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition duration-300 hover:scale-110"
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = fallbackImage
          }}
        />
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            onClick={() => toggleWishlist(product)}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
              isWishlisted(product.id)
                ? 'border-red-200 bg-red-50 text-red-500'
                : 'border-white/70 bg-white/80 text-primary hover:bg-white'
            }`}
          >
            {isWishlisted(product.id) ? 'Saved' : 'Wishlist'}
          </button>
          <button
            onClick={() => toggleCompare(product)}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
              isCompared(product.id)
                ? 'border-accent bg-accent/10 text-primary'
                : 'border-white/70 bg-white/80 text-primary hover:bg-white'
            }`}
          >
            {isCompared(product.id) ? 'In Compare' : 'Compare'}
          </button>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link to={`/products/${product.id}`} className="text-lg font-semibold text-primary">
          {product.name}
        </Link>
        <RatingStars rating={product.rating} />
        <p className="text-sm text-muted line-clamp-2">{product.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
          <button
            onClick={() => addItem(product, 1)}
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

