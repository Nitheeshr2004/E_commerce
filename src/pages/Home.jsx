import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { products, categories } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 8)
  const heroSlides = featured.slice(0, 5)
  const [activeSlide, setActiveSlide] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setInterval(
      () => setActiveSlide((prev) => (prev + 1) % heroSlides.length),
      4200,
    )
    return () => clearInterval(timer)
  }, [heroSlides.length])

  const fashionPicks = products
    .filter((p) => p.category === 'Men Fashion' || p.category === 'Women Fashion')
    .slice(0, 6)
  const groceryPicks = products.filter((p) => p.category === 'Groceries').slice(0, 4)

  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 to-indigo-700 text-white shadow-lg">
        <div className="grid gap-6 p-8 lg:grid-cols-2 lg:items-center">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.2em] text-indigo-200">New Season</p>
            <h1 className="text-3xl font-bold sm:text-4xl">Discover premium products for you</h1>
            <p className="max-w-xl text-indigo-100">
              Curated tech, fashion, and grocery essentials with fast delivery and trusted quality.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/products"
                className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:shadow-lg"
              >
                Shop now
              </Link>
              <Link
                to="/products"
                className="rounded-full border border-white/40 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                View products
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <button
                onClick={() => navigate('/products?category=Phones')}
                className="rounded-full border border-white/30 px-3 py-1 text-white/90 hover:bg-white/10 transition"
              >
                Phones
              </button>
              <button
                onClick={() => navigate('/products?category=Laptops')}
                className="rounded-full border border-white/30 px-3 py-1 text-white/90 hover:bg-white/10 transition"
              >
                Electronics
              </button>
              <button
                onClick={() => navigate('/products?category=Men%20Fashion')}
                className="rounded-full border border-white/30 px-3 py-1 text-white/90 hover:bg-white/10 transition"
              >
                Fashion
              </button>
              <button
                onClick={() => navigate('/appliances')}
                className="rounded-full border border-white/30 px-3 py-1 text-white/90 hover:bg-white/10 transition"
              >
                Appliances
              </button>
              <button
                onClick={() => navigate('/products?category=Groceries')}
                className="rounded-full border border-white/30 px-3 py-1 text-white/90 hover:bg-white/10 transition"
              >
                Groceries
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-2xl bg-white/10 backdrop-blur">
              <img
                src={heroSlides[activeSlide]?.images[0]}
                alt={heroSlides[activeSlide]?.name}
                className="h-80 w-full object-cover"
              />
              <div className="p-4">
                <p className="text-sm text-indigo-100">{heroSlides[activeSlide]?.category}</p>
                <p className="text-lg font-semibold text-white">{heroSlides[activeSlide]?.name}</p>
              </div>
            </div>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveSlide(i)}
                  className={`h-2.5 w-2.5 rounded-full transition ${
                    activeSlide === i ? 'bg-white' : 'bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-primary">Featured products</h2>
          <Link to="/products" className="text-sm font-semibold text-accent">
            View all
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold text-primary">Shop by category</h3>
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <Link
              key={cat}
              to={`/products?category=${encodeURIComponent(cat)}`}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm transition hover:-translate-y-0.5 hover:shadow"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-primary">Fashion trends</h2>
          <Link to="/products?category=Men%20Fashion" className="text-sm font-semibold text-accent">
            View all fashion
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fashionPicks.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-primary">Groceries essentials</h2>
          <Link to="/products?category=Groceries" className="text-sm font-semibold text-accent">
            View groceries
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {groceryPicks.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  )
}

