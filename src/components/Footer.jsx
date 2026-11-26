import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const cols = [
  { title: 'Shop', links: [['Watches', '/shop?category=Watches'], ['Leather goods', '/shop?category=Leather'], ['Jewellery', '/shop?category=Jewellery'], ['Beauty', '/shop?category=Beauty'], ['Eyewear', '/shop?category=Eyewear']] },
  { title: 'Client care', links: [['Shipping', '/'], ['Returns', '/'], ['Care & repair', '/'], ['Contact us', '/']] },
  { title: 'Maison', links: [['Our story', '/#story'], ['Journal', '/#journal'], ['Stores', '/'], ['Careers', '/']] },
]

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    if (/^\S+@\S+\.\S+$/.test(email)) setDone(true)
  }
  return (
    <section className="bg-blush">
      <div className="container-x grid items-center gap-8 py-16 md:grid-cols-2 md:py-20">
        <div>
          <p className="eyebrow">The private list</p>
          <h2 className="mt-3 font-display text-[34px] leading-tight sm:text-5xl">Be first to the <em className="text-gold-deep">new season.</em></h2>
          <p className="mt-3 max-w-md text-ink-soft">Early access to new collections, atelier stories and invitations to private viewings. 10% off your first order.</p>
        </div>
        {done ? (
          <p className="animate-fade-up font-display text-2xl">Thank you — welcome to the list.</p>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input id="newsletter-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" className="input h-14 flex-1" />
            <button className="btn-primary h-14">Subscribe <ArrowRight size={16} /></button>
          </form>
        )}
      </div>
    </section>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-line bg-cream">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <span className="font-display text-xl font-semibold tracking-[0.22em]">MAISON AURÈLE</span>
          <p className="max-w-xs text-sm leading-relaxed text-muted">Timepieces, leather goods and fine jewellery, made in small numbers by hand.</p>
          <div className="flex gap-4 text-[12px] font-semibold uppercase tracking-[0.14em]">
            <a href="#" className="hover:text-gold-deep">Instagram</a>
            <a href="#" className="hover:text-gold-deep">Pinterest</a>
            <a href="#" className="hover:text-gold-deep">TikTok</a>
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title} className="flex flex-col gap-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">{c.title}</p>
            {c.links.map(([label, to]) => (
              <Link key={label} to={to} className="text-sm hover:text-gold-deep">{label}</Link>
            ))}
          </div>
        ))}
      </div>
      <div className="container-x flex flex-col justify-between gap-2 border-t border-line py-6 text-[12px] text-muted sm:flex-row">
        <span>© {new Date().getFullYear()} Maison Aurèle — a concept project. All products are fictional.</span>
        <span>Photography via Unsplash · Privacy · Terms</span>
      </div>
    </footer>
  )
}
