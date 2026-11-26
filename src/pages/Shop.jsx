import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { categories, products, searchProducts } from '../data/products'
import { useStore } from '../context/StoreContext'

const sorts = {
  featured: { label: 'Featured', fn: () => 0 },
  'price-asc': { label: 'Price: low to high', fn: (a, b) => a.price - b.price },
  'price-desc': { label: 'Price: high to low', fn: (a, b) => b.price - a.price },
  name: { label: 'Name: A–Z', fn: (a, b) => a.name.localeCompare(b.name) },
}

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const { wishlist } = useStore()
  const q = params.get('q') ?? ''
  const category = params.get('category') ?? 'All'
  const sort = params.get('sort') ?? 'featured'
  const onlyWish = params.get('wishlist') === '1'

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (!value || value === 'All' || (key === 'sort' && value === 'featured')) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const list = useMemo(() => {
    let r = q ? searchProducts(q) : products
    if (category !== 'All') r = r.filter((p) => p.category === category)
    if (onlyWish) r = r.filter((p) => wishlist.includes(p.id))
    return sort === 'featured' ? r : [...r].sort(sorts[sort].fn)
  }, [q, category, sort, onlyWish, wishlist])

  const title = onlyWish ? 'Your wishlist' : category !== 'All' ? category : q ? 'Search results' : 'All pieces'

  return (
    <div>
      <section className="bg-sand">
        <div className="container-x py-12 sm:py-16">
          <p className="eyebrow">Shop</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">{title}</h1>
          <div className="relative mt-8 max-w-xl">
            <Search size={18} strokeWidth={1.6} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
            <label htmlFor="shop-search" className="sr-only">Search products</label>
            <input id="shop-search" value={q} onChange={(e) => update('q', e.target.value)} placeholder="Search the collection…" className="input h-14 pl-11 pr-12" />
            {q && <button onClick={() => update('q', '')} aria-label="Clear search" className="absolute right-1 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center text-muted hover:text-ink"><X size={18} /></button>}
          </div>
        </div>
      </section>

      <div className="sticky top-[72px] z-30 border-b border-line bg-cream/95 backdrop-blur">
        <div className="container-x flex flex-col gap-3 py-3 md:flex-row md:items-center md:justify-between">
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0">
            {['All', ...categories.map((c) => c.name)].map((c) => (
              <button key={c} onClick={() => update('category', c)} aria-pressed={category === c}
                className={`h-10 shrink-0 rounded-full border px-4 text-[13px] transition ${category === c ? 'border-ink bg-ink text-cream' : 'border-line bg-white hover:border-ink'}`}>{c}</button>
            ))}
            {onlyWish && <button onClick={() => update('wishlist', '')} className="h-10 shrink-0 rounded-full border border-coral bg-blush px-4 text-[13px]">Wishlist ✕</button>}
          </div>
          <div className="flex items-center justify-between gap-4 md:justify-end">
            <span className="text-[13px] text-muted">{list.length} piece{list.length === 1 ? '' : 's'}</span>
            <label className="flex items-center gap-2 text-[13px]">
              <span className="text-muted">Sort</span>
              <select value={sort} onChange={(e) => update('sort', e.target.value)} className="h-10 border border-line bg-white px-3 text-[13px] outline-none focus:border-ink">
                {Object.entries(sorts).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
              </select>
            </label>
          </div>
        </div>
      </div>

      <section className="container-x py-10 sm:py-14">
        {list.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {list.map((p, i) => <ProductCard key={p.id} product={p} priority={i < 4} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <h2 className="font-display text-3xl">{onlyWish ? 'Nothing saved yet' : 'No pieces found'}</h2>
            <p className="text-muted">{onlyWish ? 'Tap the heart on any piece to save it here.' : 'Try another search term or category.'}</p>
            <button onClick={() => setParams({})} className="btn-outline mt-2">Clear filters</button>
          </div>
        )}
      </section>
    </div>
  )
}
