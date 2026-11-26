import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Search, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { img, popularSearches, products, searchProducts } from '../data/products'
import { formatPrice } from '../utils/format'

function Highlight({ text, query }) {
  const terms = query.trim().split(/\s+/).filter(Boolean).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  if (!terms.length) return text
  const parts = text.split(new RegExp(`(${terms.join('|')})`, 'gi'))
  return parts.map((part, i) =>
    terms.some((t) => new RegExp(`^${t}$`, 'i').test(part)) ? <mark key={i} className="bg-blush text-ink">{part}</mark> : part
  )
}

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen, addToCart } = useStore()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  const results = useMemo(() => (query.trim() ? searchProducts(query).slice(0, 6) : []), [query])
  const suggestions = useMemo(() => products.filter((p) => p.bestseller).slice(0, 4), [])

  useEffect(() => {
    if (!searchOpen) return
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => inputRef.current?.focus(), 50)
    return () => { clearTimeout(t); document.body.style.overflow = '' }
  }, [searchOpen])

  useEffect(() => setActive(0), [query])

  if (!searchOpen) return null

  const close = () => { setSearchOpen(false); setQuery('') }
  const goToProduct = (id) => { navigate(`/product/${id}`); close() }
  const seeAll = () => { navigate(`/shop?q=${encodeURIComponent(query.trim())}`); close() }

  const onKeyDown = (e) => {
    if (e.key === 'Escape') close()
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
    if (e.key === 'Enter') {
      if (results[active]) goToProduct(results[active].id)
      else if (query.trim()) seeAll()
    }
  }

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Search products">
      <button aria-label="Close search" className="animate-fade-in absolute inset-0 bg-ink/40 backdrop-blur-[2px]" onClick={close} />
      <div className="animate-fade-up relative max-h-[100dvh] overflow-y-auto bg-cream shadow-2xl">
        <div className="container-x py-5 sm:py-8">
          <div className="flex items-center gap-3 border-b-2 border-ink pb-3">
            <Search size={22} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />
            <label htmlFor="site-search" className="sr-only">Search products</label>
            <input
              id="site-search"
              ref={inputRef}
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Search watches, bags, jewellery…"
              autoComplete="off"
              role="combobox"
              aria-expanded={results.length > 0}
              aria-controls="search-results"
              aria-activedescendant={results[active] ? `sr-${results[active].id}` : undefined}
              className="h-12 w-full bg-transparent font-display text-2xl outline-none placeholder:text-muted/70 sm:text-4xl"
            />
            {query && (
              <button onClick={() => setQuery('')} className="hidden h-11 shrink-0 px-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted hover:text-ink sm:block">Clear</button>
            )}
            <button onClick={close} aria-label="Close search" className="inline-flex h-11 w-11 shrink-0 items-center justify-center hover:text-gold-deep">
              <X size={24} strokeWidth={1.5} />
            </button>
          </div>

          {!query.trim() && (
            <div className="grid gap-10 py-8 md:grid-cols-[1fr_2fr]">
              <div>
                <p className="eyebrow mb-4">Popular searches</p>
                <div className="flex flex-wrap gap-2">
                  {popularSearches.map((s) => (
                    <button key={s} onClick={() => setQuery(s)} className="h-10 rounded-full border border-line bg-white px-4 text-[13px] transition hover:border-ink">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="eyebrow mb-4">Trending now</p>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {suggestions.map((p) => (
                    <button key={p.id} onClick={() => goToProduct(p.id)} className="group text-left">
                      <div className="aspect-square overflow-hidden bg-sand">
                        <img src={img(p.image, 400)} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      </div>
                      <p className="mt-2 font-display text-[15px] leading-tight">{p.name}</p>
                      <p className="text-[13px] text-muted">{formatPrice(p.price)}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {query.trim() && (
            <div className="py-6">
              <p className="mb-4 text-[13px] text-muted" aria-live="polite">
                {results.length ? `${searchProducts(query).length} result${searchProducts(query).length === 1 ? '' : 's'} for “${query.trim()}”` : `No results for “${query.trim()}”`}
              </p>
              {results.length > 0 ? (
                <ul id="search-results" role="listbox" className="divide-y divide-line">
                  {results.map((p, i) => (
                    <li key={p.id} id={`sr-${p.id}`} role="option" aria-selected={i === active}
                      onMouseEnter={() => setActive(i)}
                      className={`flex items-center gap-4 py-3 transition-colors ${i === active ? 'bg-sand' : ''} -mx-3 px-3`}>
                      <button onClick={() => goToProduct(p.id)} className="flex min-w-0 flex-1 items-center gap-4 text-left">
                        <img src={img(p.image, 200)} alt="" className="h-16 w-16 shrink-0 object-cover sm:h-20 sm:w-20" />
                        <span className="min-w-0">
                          <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{p.category}</span>
                          <span className="block truncate font-display text-lg sm:text-xl"><Highlight text={p.name} query={query} /></span>
                          <span className="block text-[13px] text-muted">{formatPrice(p.price)}</span>
                        </span>
                      </button>
                      <button onClick={() => addToCart(p.id)} className="btn-outline h-10 shrink-0 px-4 text-[11px]">Add<span className="hidden sm:inline"> to bag</span></button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex flex-col items-start gap-4 py-6">
                  <p className="text-ink-soft">Try a different word, or browse a popular search:</p>
                  <div className="flex flex-wrap gap-2">
                    {popularSearches.slice(0, 4).map((s) => (
                      <button key={s} onClick={() => setQuery(s)} className="h-10 rounded-full border border-line bg-white px-4 text-[13px] hover:border-ink">{s}</button>
                    ))}
                  </div>
                </div>
              )}
              {results.length > 0 && (
                <button onClick={seeAll} className="mt-6 inline-flex items-center gap-2 border-b border-ink pb-1 text-[12px] font-semibold uppercase tracking-[0.14em] hover:text-gold-deep">
                  View all results <ArrowRight size={16} strokeWidth={1.5} />
                </button>
              )}
            </div>
          )}

          <p className="hidden pb-2 text-[12px] text-muted sm:block">
            <kbd className="rounded border border-line px-1.5">↑</kbd> <kbd className="rounded border border-line px-1.5">↓</kbd> to navigate · <kbd className="rounded border border-line px-1.5">Enter</kbd> to open · <kbd className="rounded border border-line px-1.5">Esc</kbd> to close · <Link to="/shop" onClick={close} className="underline">Browse all</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
