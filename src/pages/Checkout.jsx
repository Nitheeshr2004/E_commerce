import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { paymentQR } from '../data/products'

const PAYMENT_METHODS = ['card', 'cod', 'qr']

export default function Checkout() {
  const { items, totals } = useCart()
  const { user } = useAuth()
  const [method, setMethod] = useState('card')
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' })
  const [address, setAddress] = useState({ line1: '', city: '', country: '' })
  const [message, setMessage] = useState('')

  const isCardValid = useMemo(
    () => card.number.length >= 12 && card.name && card.expiry && card.cvv.length >= 3,
    [card],
  )

  if (!items.length) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-primary text-lg font-semibold">Cart is empty.</p>
        <Link to="/products" className="mt-4 inline-block text-sm font-semibold text-accent">
          Browse products
        </Link>
      </div>
    )
  }

  const handlePlaceOrder = () => {
    if (method === 'card' && !isCardValid) {
      setMessage('Please complete card details.')
      return
    }
    if (!address.line1 || !address.city || !address.country) {
      setMessage('Please complete shipping address.')
      return
    }
    const label =
      method === 'card'
        ? 'Card'
        : method === 'cod'
          ? 'Cash on Delivery'
          : 'Pay via QR Code'
    setMessage(`Order placed with ${label}. This is a demo payment flow.`)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-primary">Contact</h2>
          <div className="mt-3 text-sm text-muted">
            {user?.email || 'No email'} {user?.name ? `• ${user.name}` : ''}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-semibold text-primary">Shipping address</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Address line"
              value={address.line1}
              onChange={(e) => setAddress({ ...address, line1: e.target.value })}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none sm:col-span-2"
            />
            <input
              type="text"
              placeholder="City"
              value={address.city}
              onChange={(e) => setAddress({ ...address, city: e.target.value })}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none"
            />
            <input
              type="text"
              placeholder="Country"
              value={address.country}
              onChange={(e) => setAddress({ ...address, country: e.target.value })}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-semibold text-primary">Payment method</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {PAYMENT_METHODS.map((m) => (
              <button
                key={m}
                onClick={() => setMethod(m)}
                className={`rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                  method === m
                    ? 'border-accent bg-accent/10 text-primary'
                    : 'border-slate-200 bg-white text-muted hover:bg-slate-50'
                }`}
              >
                {m === 'card' && 'Debit / Credit Card'}
                {m === 'cod' && 'Cash on Delivery'}
                {m === 'qr' && 'Pay via QR Code'}
              </button>
            ))}
          </div>

          {method === 'card' && (
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Card number"
                value={card.number}
                onChange={(e) => setCard({ ...card, number: e.target.value })}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none sm:col-span-2"
              />
              <input
                type="text"
                placeholder="Name on card"
                value={card.name}
                onChange={(e) => setCard({ ...card, name: e.target.value })}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none sm:col-span-2"
              />
              <input
                type="text"
                placeholder="MM/YY"
                value={card.expiry}
                onChange={(e) => setCard({ ...card, expiry: e.target.value })}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none"
              />
              <input
                type="password"
                placeholder="CVV"
                value={card.cvv}
                onChange={(e) => setCard({ ...card, cvv: e.target.value })}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-accent focus:outline-none"
              />
            </div>
          )}

          {method === 'qr' && (
            <div className="rounded-xl border border-dashed border-accent/40 bg-accent/5 p-4 text-sm text-primary">
              <p className="font-semibold">Scan to pay</p>
              <p className="text-muted mb-2">
                Secure UPI QR — scan with any UPI app to initiate payment.
              </p>
              <div className="mt-2 flex items-center gap-4">
                <img
                  src={paymentQR.imageUrl}
                  alt="Payment QR code"
                  className="h-36 w-36 rounded-lg border border-slate-200 bg-white object-contain"
                />
                <div className="text-xs text-muted break-all">
                  <p className="font-semibold text-primary mb-1">UPI ID</p>
                  <p>{decodeURIComponent(paymentQR.upiURI)}</p>
                </div>
              </div>
            </div>
          )}

          {method === 'cod' && (
            <p className="text-sm text-muted">Pay with cash when your order is delivered.</p>
          )}
        </div>

        {message && (
          <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            {message}
          </div>
        )}
      </div>

      <div className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold text-primary">Order Summary</h2>
        <div className="space-y-3 text-sm">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between">
              <span>
                {item.name} × {item.quantity}
              </span>
              <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="flex justify-between text-muted">
            <span>Shipping</span>
            <span>Calculated at delivery</span>
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <div className="flex justify-between text-lg font-bold text-primary">
            <span>Total</span>
            <span>${totals.subtotal.toFixed(2)}</span>
          </div>
        </div>
        <button
          onClick={handlePlaceOrder}
          className="w-full rounded-full bg-accent px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:shadow-lg"
        >
          Place order
        </button>
        <p className="text-xs text-muted">Demo checkout: no real payment is processed.</p>
      </div>
    </div>
  )
}

