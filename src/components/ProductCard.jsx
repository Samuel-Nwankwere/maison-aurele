import { Link } from 'react-router-dom'
import { Heart, Plus } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { img } from '../data/products'
import { formatPrice } from '../utils/format'

export default function ProductCard({ product, priority = false }) {
  const { addToCart, toggleWish, wishlist } = useStore()
  const saved = wishlist.includes(product.id)

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <Link to={`/product/${product.id}`} aria-label={product.name}>
          <img
            src={img(product.image, 700)}
            alt={product.name}
            loading={priority ? 'eager' : 'lazy'}
            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
          />
        </Link>
        {product.tag && (
          <span className="absolute left-3 top-3 bg-cream px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em]">{product.tag}</span>
        )}
        <button
          onClick={() => toggleWish(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className="absolute right-2 top-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition hover:bg-cream/80"
        >
          <Heart size={19} strokeWidth={1.5} className={saved ? 'fill-coral text-coral' : ''} />
        </button>
        {/* Quick add — slides up on hover (always visible on touch screens) */}
        <button
          onClick={() => addToCart(product.id)}
          className="absolute inset-x-3 bottom-3 flex h-11 items-center justify-center gap-2 bg-cream/95 text-[11px] font-bold uppercase tracking-[0.14em] backdrop-blur transition duration-300 hover:bg-ink hover:text-cream md:translate-y-[calc(100%+16px)] md:group-hover:translate-y-0 md:focus-visible:translate-y-0"
        >
          <Plus size={15} /> Add to bag
        </button>
      </div>
      <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{product.category}</p>
          <h3 className="mt-1 font-display text-lg leading-snug sm:text-xl">
            <Link to={`/product/${product.id}`} className="hover:text-gold-deep">{product.name}</Link>
          </h3>
          <p className="mt-0.5 truncate text-[13px] text-muted">{product.detail}</p>
        </div>
        <span className="whitespace-nowrap text-[15px] font-semibold sm:pt-5">{formatPrice(product.price)}</span>
      </div>
    </article>
  )
}
