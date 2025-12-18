import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Cart() {
  const { items, updateQty, removeItem, totals } = useCart()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: '/checkout' } } })
      return
    }
    navigate('/checkout')
  }

  if (!items.length) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-primary text-lg font-semibold">Your cart is empty.</p>
        <Link to="/products" className="mt-4 inline-block text-sm font-semibold text-accent">
          Browse products
        </Link>
      </div>
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center"
          >
            <div className="h-24 w-24 overflow-hidden rounded-xl bg-slate-100">
              <img src={item.images[0]} alt={item.name} className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <Link to={`/products/${item.id}`} className="font-semibold text-primary">
                {item.name}
              </Link>
              <p className="text-sm text-muted">{item.category}</p>
              <p className="text-sm font-bold text-primary">${item.price.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-full border border-slate-200">
                <button
                  onClick={() => updateQty(item.id, item.quantity - 1)}
                  className="px-3 py-1 text-lg"
                >
                  -
                </button>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateQty(item.id, Number(e.target.value))}
                  className="w-14 border-x border-slate-200 px-2 py-1 text-center"
                />
                <button
                  onClick={() => updateQty(item.id, item.quantity + 1)}
                  className="px-3 py-1 text-lg"
                >
                  +
                </button>
              </div>
              <p className="w-24 text-right font-semibold text-primary">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button
                onClick={() => removeItem(item.id)}
                className="text-sm font-semibold text-red-500 hover:text-red-600"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-primary">Order Summary</h2>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-semibold">${totals.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-muted">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>
        </div>
        <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-4 text-sm">
          <p className="font-semibold text-primary">Payment options</p>
          <ul className="list-disc space-y-1 pl-5 text-muted">
            <li>Debit / Credit Card</li>
            <li>Cash on Delivery</li>
            <li>Pay via QR Code</li>
          </ul>
        </div>
        <div className="mt-4 rounded-xl bg-slate-50 p-4">
          <div className="flex justify-between text-lg font-bold text-primary">
            <span>Total</span>
            <span>${totals.subtotal.toFixed(2)}</span>
          </div>
        </div>
        <button
          onClick={handleCheckout}
          className="mt-4 w-full rounded-full bg-accent px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:shadow-lg"
        >
          Proceed to Checkout
        </button>
        <p className="mt-2 text-xs text-muted">Demo checkout supports card, COD, and QR options.</p>
      </div>
    </div>
  )
}

