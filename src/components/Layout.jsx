import { Link, NavLink, Outlet } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useCompare } from '../context/CompareContext'
import { useAuth } from '../context/AuthContext'
import ChatButton from './ChatButton'

const navLinkClass =
  'px-3 py-2 rounded-lg text-sm font-medium hover:bg-slate-100 transition-colors'

export default function Layout() {
  const { totals } = useCart()
  const { count: wishlistCount } = useWishlist()
  const { compareList } = useCompare()
  const { user, logout, isAuthenticated } = useAuth()

  return (
    <div className="min-h-screen bg-surface text-slate-900">
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-xl font-semibold text-primary">
            E-Kart
          </Link>
          <nav className="hidden gap-2 md:flex">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/products" className={navLinkClass}>
              Products
            </NavLink>
            <NavLink to="/compare" className={navLinkClass}>
              Compare
            </NavLink>
            <NavLink to="/wishlist" className={navLinkClass}>
              Wishlist
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
            <NavLink to="/settings" className={navLinkClass}>
              Settings
            </NavLink>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/compare"
              className="relative inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-primary shadow-sm hover:-translate-y-0.5 transition"
            >
              Compare
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold">
                {compareList.length}
              </span>
            </Link>
            <Link
              to="/wishlist"
              className="relative inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-primary shadow-sm hover:-translate-y-0.5 transition"
            >
              Wishlist
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold">
                {wishlistCount}
              </span>
            </Link>
            <Link
              to="/cart"
              className="relative inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow-md hover:shadow-lg transition"
            >
              Cart
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-bold">
                {totals.count}
              </span>
            </Link>
            {isAuthenticated ? (
              <button
                onClick={logout}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-primary hover:bg-slate-50 transition"
              >
                {user?.name?.split(' ')[0] || 'Account'} · Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-primary hover:bg-slate-50 transition"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
        <div className="border-t bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-2 text-sm font-semibold text-primary">
            <span className="text-muted">Quick menus:</span>
            <Link to="/products?scope=phones" className="rounded-full bg-slate-100 px-3 py-1 hover:-translate-y-0.5 transition">
              Phones
            </Link>
            <Link to="/products?scope=electronics" className="rounded-full bg-slate-100 px-3 py-1 hover:-translate-y-0.5 transition">
              Electronics
            </Link>
            <Link to="/fashion" className="rounded-full bg-slate-100 px-3 py-1 hover:-translate-y-0.5 transition">
              Fashion Trends
            </Link>
            <Link to="/appliances" className="rounded-full bg-slate-100 px-3 py-1 hover:-translate-y-0.5 transition">
              Appliances
            </Link>
            <Link to="/groceries" className="rounded-full bg-slate-100 px-3 py-1 hover:-translate-y-0.5 transition">
              Groceries
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>

      {/* Floating Chat Button */}
      <ChatButton />

      <footer className="border-t bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} ShopSphere. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-primary">
              Privacy
            </a>
            <a href="#terms" className="hover:text-primary">
              Terms
            </a>
            <Link to="/contact" className="hover:text-primary">
              Contact Us
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

