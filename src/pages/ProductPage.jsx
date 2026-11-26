import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronRight, Heart, PenLine, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { QtyControl } from '../components/CartDrawer'
import { getProduct, img, products } from '../data/products'
import { useStore } from '../context/StoreContext'
import { formatPrice } from '../utils/format'
import NotFound from './NotFound'

export default function ProductPage() {
  const { id } = useParams()
  const product = getProduct(id)
  const { addToCart, toggleWish, wishlist, setCartOpen } = useStore()
  const [qty, setQty] = useState(1)
  useEffect(() => setQty(1), [id])

  if (!product) return <NotFound />
  const saved = wishlist.includes(product.id)
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  return (
    <div>
      <nav aria-label="Breadcrumb" className="container-x flex items-center gap-1 py-5 text-[13px] text-muted">
        <Link to="/" className="hover:text-ink">Home</Link><ChevronRight size={14} />
        <Link to={`/shop?category=${product.category}`} className="hover:text-ink">{product.category}</Link><ChevronRight size={14} />
        <span className="truncate text-ink">{product.name}</span>
      </nav>

      <section className="container-x grid gap-10 pb-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="grid grid-cols-[1fr] gap-3 sm:grid-cols-[88px_1fr]">
          <div className="order-2 flex gap-3 sm:order-1 sm:flex-col">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`aspect-square w-20 overflow-hidden bg-sand sm:w-full ${i === 0 ? 'ring-1 ring-ink' : 'opacity-70'}`}>
                <img src={img(product.image, 200)} alt="" className="h-full w-full object-cover" style={{ objectPosition: ['center', 'top', 'bottom'][i] }} />
              </div>
            ))}
          </div>
          <div className="order-1 overflow-hidden bg-sand sm:order-2">
            <img src={img(product.image, 1200)} alt={product.name} className="aspect-[4/5] w-full object-cover" />
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
          <div>
            {product.tag && <span className="mb-3 inline-block bg-blush px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em]">{product.tag}</span>}
            <p className="eyebrow">{product.category}</p>
            <h1 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">{product.name}</h1>
            <p className="mt-2 text-muted">{product.detail}</p>
          </div>
          <p className="font-display text-3xl">{formatPrice(product.price)}</p>
          <p className="leading-relaxed text-ink-soft">{product.description}</p>
          <div className="flex flex-wrap items-center gap-3">
            <QtyControl qty={qty} onChange={(q) => setQty(Math.max(1, Math.min(10, q)))} />
            <button onClick={() => { addToCart(product.id, qty); setCartOpen(true) }} className="btn-primary h-11 flex-1">Add to bag — {formatPrice(product.price * qty)}</button>
            <button onClick={() => toggleWish(product.id)} aria-pressed={saved} aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'} className="inline-flex h-11 w-11 items-center justify-center border border-line hover:border-ink">
              <Heart size={18} strokeWidth={1.5} className={saved ? 'fill-coral text-coral' : ''} />
            </button>
          </div>
          <ul className="grid gap-4 border-t border-line pt-6 text-sm sm:grid-cols-2">
            {[[Truck, 'Complimentary delivery over $500'], [RotateCcw, 'Free returns within 30 days'], [ShieldCheck, 'Certificate of authenticity'], [PenLine, 'Complimentary engraving']].map(([Icon, t]) => (
              <li key={t} className="flex items-center gap-3"><Icon size={18} strokeWidth={1.5} className="text-gold-deep" />{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-white">
          <div className="container-x py-16">
            <h2 className="mb-8 font-display text-3xl sm:text-4xl">You may also like</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
