

import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'
import { WishlistProvider } from './context/WishlistContext'
import { CompareProvider } from './context/CompareContext'
import { UserProvider } from './context/UserContext'
import { useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Wishlist from './pages/Wishlist'
import Compare from './pages/Compare'
import Checkout from './pages/Checkout'
import Fashion from './pages/Fashion'
import Appliances from './pages/Appliances'
import Groceries from './pages/Groceries'
import ContactUs from './pages/ContactUs'
import Settings from './pages/Settings'
import './App.css'

function RequireAuth({ children }) {
  const location = useLocation()
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return children
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <UserProvider>
          <WishlistProvider>
            <CompareProvider>
              <CartProvider>
                <Routes>
                  <Route element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/products/:id" element={<ProductDetail />} />
                    <Route path="/fashion" element={<Fashion />} />
                    <Route path="/appliances" element={<Appliances />} />
                    <Route path="/groceries" element={<Groceries />} />
                    <Route path="/contact" element={<ContactUs />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route
                      path="/checkout"
                      element={
                        <RequireAuth>
                          <Checkout />
                        </RequireAuth>
                      }
                    />
                    <Route
                      path="/wishlist"
                      element={
                        <RequireAuth>
                          <Wishlist />
                        </RequireAuth>
                      }
                    />
                    <Route
                      path="/compare"
                      element={
                        <RequireAuth>
                          <Compare />
                        </RequireAuth>
                      }
                    />
                    <Route
                      path="/settings"
                      element={
                        <RequireAuth>
                          <Settings />
                        </RequireAuth>
                      }
                    />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                  </Route>
                </Routes>
              </CartProvider>
            </CompareProvider>
          </WishlistProvider>
        </UserProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
