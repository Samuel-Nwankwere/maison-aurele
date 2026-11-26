import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Lock, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { img } from '../data/products'
import { formatPrice, FREE_SHIPPING_AT } from '../utils/format'

export function QtyControl({ qty, onChange, size = 'md' }) {
  const h = size === 'sm' ? 'h-9' : 'h-11'
  return (
    <div className={`inline-flex items-center border border-line ${h}`}>
      <button aria-label="Decrease quantity" onClick={() => onChange(qty - 1)} className={`inline-flex ${h} w-10 items-center justify-center hover:bg-sand`}><Minus size={14} /></button>
      <span className="min-w-8 text-center text-sm font-medium" aria-live="polite">{qty}</span>
      <button aria-label="Increase quantity" onClick={() => onChange(qty + 1)} disabled={qty >= 10} className={`inline-flex ${h} w-10 items-center justify-center hover:bg-sand disabled:opacity-40`}><Plus size={14} /></button>
    </div>
  )
}

export default function CartDrawer() {
  const { cartOpen, setCartOpen, items, count, subtotal, shipping, total, setQty, removeFromCart } = useStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (!cartOpen) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setCartOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [cartOpen, setCartOpen])

  if (!cartOpen) return null
  const close = () => setCartOpen(false)
  const remaining = Math.max(0, FREE_SHIPPING_AT - subtotal)
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_AT) * 100)

  return (
    <div className="fixed inset-0 z-[55]" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <button aria-label="Close bag" className="animate-fade-in absolute inset-0 bg-ink/40" onClick={close} />
      <aside className="animate-slide-in absolute inset-y-0 right-0 flex w-full max-w-[460px] flex-col bg-cream shadow-[-24px_0_60px_rgba(30,26,23,0.15)]">
        <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-7">
          <h2 className="font-display text-2xl sm:text-[28px]">Your bag <span className="font-sans text-sm text-muted">({count})</span></h2>
          <button onClick={close} aria-label="Close bag" className="inline-flex h-11 w-11 items-center justify-center hover:text-gold-deep"><X size={22} strokeWidth={1.5} /></button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-10 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blush"><ShoppingBag size={26} strokeWidth={1.4} /></span>
            <h3 className="font-display text-2xl">Your bag is empty</h3>
            <p className="text-muted">Discover this season’s pieces.</p>
            <Link to="/shop" onClick={close} className="btn-primary mt-2">Shop the edit</Link>
          </div>
        ) : (
          <>
            <div className="bg-sand px-5 py-4 text-[13px] sm:px-7">
              <p>{remaining > 0 ? <>You are <strong>{formatPrice(remaining)}</strong> away from complimentary delivery.</> : 'You’ve unlocked complimentary delivery.'}</p>
              <div className="mt-2.5 h-[3px] bg-sand-deep"><div className="h-full bg-gold-deep transition-all duration-500" style={{ width: `${pct}%` }} /></div>
            </div>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5 sm:px-7">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-5">
                  <Link to={`/product/${item.id}`} onClick={close} className="h-[120px] w-24 shrink-0 overflow-hidden bg-sand">
                    <img src={img(item.image, 240)} alt={item.name} className="h-full w-full object-cover" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex justify-between gap-3">
                      <Link to={`/product/${item.id}`} onClick={close} className="font-display text-lg leading-snug hover:text-gold-deep">{item.name}</Link>
                      <span className="whitespace-nowrap text-sm font-semibold">{formatPrice(item.price * item.qty)}</span>
                    </div>
                    <span className="text-[13px] text-muted">{item.detail}</span>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <QtyControl qty={item.qty} onChange={(q) => setQty(item.id, q)} size="sm" />
                      <button onClick={() => removeFromCart(item.id)} className="h-11 px-1 text-[13px] text-muted underline underline-offset-4 hover:text-ink">Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 border-t border-line px-5 pb-6 pt-5 sm:px-7">
              <div className="flex justify-between text-sm text-ink-soft"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between text-sm text-ink-soft"><span>Shipping</span><span>{shipping === 0 ? 'Complimentary' : formatPrice(shipping)}</span></div>
              <div className="flex items-baseline justify-between border-t border-line pt-3">
                <span className="font-semibold">Total</span>
                <span className="font-display text-3xl">{formatPrice(total)}</span>
              </div>
              <p className="text-[12px] text-muted">Taxes calculated at checkout.</p>
              <button onClick={() => { close(); navigate('/checkout') }} className="btn-primary h-14 w-full">
                <Lock size={16} strokeWidth={1.6} /> Secure checkout
              </button>
              <button onClick={close} className="h-11 text-[13px] underline underline-offset-4 hover:text-gold-deep">Continue shopping</button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
