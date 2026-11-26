import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, CreditCard, Lock } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { img } from '../data/products'
import { formatPrice } from '../utils/format'

const Field = ({ label, id, className = '', ...props }) => (
  <div className={`flex flex-col gap-1.5 ${className}`}>
    <label htmlFor={id} className="text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-soft">{label}</label>
    <input id={id} name={id} className="input" required {...props} />
  </div>
)

export default function Checkout() {
  const { items, subtotal, shipping, total, clearCart } = useStore()
  const [order, setOrder] = useState(null)
  const [delivery, setDelivery] = useState('standard')
  const express = delivery === 'express' ? 35 : 0
  const tax = Math.round(subtotal * 0.075)
  const grand = total + express + tax

  const placeOrder = (e) => {
    e.preventDefault()
    setOrder({ number: `MA-${Math.floor(100000 + Math.random() * 900000)}`, email: new FormData(e.currentTarget).get('email') })
    clearCart()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (order) {
    return (
      <section className="container-x flex flex-col items-center gap-5 py-24 text-center">
        <span className="animate-fade-up flex h-20 w-20 items-center justify-center rounded-full bg-blush text-gold-deep"><Check size={34} strokeWidth={1.5} /></span>
        <p className="eyebrow">Order confirmed</p>
        <h1 className="font-display text-5xl">Thank you.</h1>
        <p className="max-w-md text-ink-soft">Your order <strong>{order.number}</strong> has been placed. A confirmation will be sent to {order.email}. <br />(This is a demo — no payment was taken.)</p>
        <Link to="/shop" className="btn-primary mt-4">Continue shopping</Link>
      </section>
    )
  }

  if (!items.length) {
    return (
      <section className="container-x flex flex-col items-center gap-4 py-24 text-center">
        <h1 className="font-display text-4xl">Your bag is empty</h1>
        <p className="text-muted">Add a piece or two before checking out.</p>
        <Link to="/shop" className="btn-primary mt-2">Shop the collection</Link>
      </section>
    )
  }

  return (
    <div className="bg-sand/50">
      <div className="container-x py-10 sm:py-14">
        <h1 className="font-display text-4xl sm:text-5xl">Checkout</h1>
        <p className="mt-2 flex items-center gap-2 text-sm text-muted"><Lock size={14} /> Secure, encrypted checkout</p>

        <form onSubmit={placeOrder} className="mt-10 grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-10">
            <fieldset className="flex flex-col gap-4 bg-white p-6 sm:p-8">
              <legend className="float-left mb-2 w-full font-display text-2xl">1. Contact</legend>
              <Field label="Email" id="email" type="email" placeholder="you@example.com" autoComplete="email" />
              <Field label="Phone" id="phone" type="tel" placeholder="+234 800 000 0000" autoComplete="tel" />
            </fieldset>

            <fieldset className="grid gap-4 bg-white p-6 sm:grid-cols-2 sm:p-8">
              <legend className="float-left mb-2 w-full font-display text-2xl sm:col-span-2">2. Shipping address</legend>
              <Field label="First name" id="first" autoComplete="given-name" />
              <Field label="Last name" id="last" autoComplete="family-name" />
              <Field label="Address" id="address" autoComplete="street-address" className="sm:col-span-2" />
              <Field label="City" id="city" autoComplete="address-level2" />
              <Field label="Postal code" id="zip" autoComplete="postal-code" />
              <div className="flex flex-col gap-3 sm:col-span-2">
                <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-soft">Delivery</span>
                {[['standard', 'Standard (3–5 days)', shipping === 0 ? 'Complimentary' : formatPrice(shipping)], ['express', 'Express (next day)', '+ $35']].map(([v, l, p]) => (
                  <label key={v} className={`flex h-14 cursor-pointer items-center justify-between border px-4 text-sm transition ${delivery === v ? 'border-ink bg-sand/60' : 'border-line'}`}>
                    <span className="flex items-center gap-3"><input type="radio" name="delivery" value={v} checked={delivery === v} onChange={() => setDelivery(v)} className="accent-[#1e1a17]" />{l}</span>
                    <span className="font-semibold">{p}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="grid gap-4 bg-white p-6 sm:grid-cols-2 sm:p-8">
              <legend className="float-left mb-2 flex w-full items-center gap-2 font-display text-2xl sm:col-span-2">3. Payment <CreditCard size={20} strokeWidth={1.5} className="text-muted" /></legend>
              <Field label="Card number" id="card" inputMode="numeric" placeholder="4242 4242 4242 4242" autoComplete="cc-number" className="sm:col-span-2" />
              <Field label="Expiry" id="exp" placeholder="MM / YY" autoComplete="cc-exp" />
              <Field label="CVC" id="cvc" inputMode="numeric" placeholder="123" autoComplete="cc-csc" />
              <p className="text-[12px] text-muted sm:col-span-2">Demo only — use any test values. No real payment is processed.</p>
            </fieldset>
          </div>

          <aside className="flex flex-col gap-5 bg-white p-6 sm:p-8 lg:sticky lg:top-24">
            <h2 className="font-display text-2xl">Order summary</h2>
            <ul className="flex flex-col divide-y divide-line">
              {items.map((i) => (
                <li key={i.id} className="flex items-center gap-4 py-3">
                  <span className="relative">
                    <img src={img(i.image, 160)} alt="" className="h-16 w-16 object-cover" />
                    <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[10px] font-bold text-cream">{i.qty}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display">{i.name}</span>
                    <span className="block text-[12px] text-muted">{i.detail}</span>
                  </span>
                  <span className="text-sm font-semibold">{formatPrice(i.price * i.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2 border-t border-line pt-4 text-sm text-ink-soft">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>{shipping + express === 0 ? 'Complimentary' : formatPrice(shipping + express)}</span></div>
              <div className="flex justify-between"><span>Estimated tax (7.5%)</span><span>{formatPrice(tax)}</span></div>
            </div>
            <div className="flex items-baseline justify-between border-t border-line pt-4">
              <span className="font-semibold">Total</span>
              <span className="font-display text-3xl">{formatPrice(grand)}</span>
            </div>
            <button type="submit" className="btn-primary h-14 w-full"><Lock size={16} /> Place order</button>
            <Link to="/shop" className="text-center text-[13px] underline underline-offset-4">Continue shopping</Link>
          </aside>
        </form>
      </div>
    </div>
  )
}
