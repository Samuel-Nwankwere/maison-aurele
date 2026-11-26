import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Instagram, PenLine, Quote, RotateCcw, ShieldCheck, Star, Truck } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import SectionHeading from '../components/SectionHeading'
import { categories, img, journal, lookbook, products, testimonials } from '../data/products'

/* ---------- Perks ---------- */
const perks = [
  { icon: Truck, title: 'Complimentary delivery', text: 'On orders over $500' },
  { icon: RotateCcw, title: '30-day returns', text: 'No questions asked' },
  { icon: ShieldCheck, title: 'Authenticity guaranteed', text: 'Certificate with every piece' },
  { icon: PenLine, title: 'Complimentary engraving', text: 'Make it unmistakably yours' },
]

export function Perks() {
  return (
    <section className="border-b border-line bg-cream">
      <div className="container-x grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
        {perks.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush text-gold-deep"><Icon size={20} strokeWidth={1.5} /></span>
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-[13px] text-muted">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------- Shop by category ---------- */
export function Categories() {
  return (
    <section className="container-x py-16 sm:py-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="Explore" title="Shop by category" />
        <Link to="/shop" className="inline-flex items-center gap-2 border-b border-ink pb-1 text-[12px] font-bold uppercase tracking-[0.14em] hover:text-gold-deep">All categories <ArrowRight size={15} /></Link>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((c) => (
          <Link key={c.name} to={`/shop?category=${c.name}`} className="group flex flex-col gap-3">
            <div className="aspect-[3/4] overflow-hidden rounded-t-full bg-sand">
              <img src={img(c.image, 500)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="text-center">
              <p className="font-display text-xl group-hover:text-gold-deep">{c.name}</p>
              <p className="text-[12px] text-muted">{c.blurb}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

/* ---------- Featured products with tabs ---------- */
export function FeaturedProducts() {
  const tabs = ['All', ...categories.map((c) => c.name)]
  const [tab, setTab] = useState('All')
  const list = useMemo(() => (tab === 'All' ? products : products.filter((p) => p.category === tab)).slice(0, 8), [tab])

  return (
    <section id="shop" className="bg-white">
      <div className="container-x py-16 sm:py-24">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="The Edit" title="Pieces of the season" />
          <div role="tablist" aria-label="Filter by category" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {tabs.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
                className={`h-11 shrink-0 rounded-full border px-5 text-[13px] font-medium transition ${tab === t ? 'border-ink bg-ink text-cream' : 'border-line bg-cream hover:border-ink'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <div key={tab} className="animate-fade-in grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="mt-12 flex justify-center">
          <Link to={tab === 'All' ? '/shop' : `/shop?category=${tab}`} className="btn-outline px-10">View all {tab === 'All' ? 'products' : tab.toLowerCase()}</Link>
        </div>
      </div>
    </section>
  )
}

/* ---------- Editorial banner ---------- */
export function EditorialBanner() {
  return (
    <section className="relative">
      <img src={img('1469334031218-e382a71b716b', 1800)} alt="A smiling woman in sunglasses against a sunny yellow wall" loading="lazy" className="h-[560px] w-full object-cover object-[center_30%] sm:h-[640px]" />
      <div className="absolute inset-0 flex items-end sm:items-center">
        <div className="container-x pb-6 sm:pb-0">
          <div className="max-w-md bg-cream/95 p-7 backdrop-blur sm:p-10">
            <p className="eyebrow">The Sunshine Edit</p>
            <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Light, golden &amp; made for long days.</h2>
            <p className="mt-4 text-ink-soft">Woven bags, amber lenses and rose-gold accents — our brightest collection yet.</p>
            <Link to="/shop?category=Eyewear" className="btn-primary mt-6">Shop the edit <ArrowRight size={16} /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Best sellers carousel ---------- */
export function BestSellers() {
  const ref = useRef(null)
  const list = products.filter((p) => p.bestseller)
  const scroll = (dir) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' })

  return (
    <section className="py-16 sm:py-24">
      <div className="container-x mb-10 flex items-end justify-between gap-4">
        <SectionHeading eyebrow="Most loved" title="Best sellers" />
        <div className="flex gap-2">
          <button onClick={() => scroll(-1)} aria-label="Scroll left" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white hover:border-ink"><ArrowLeft size={18} /></button>
          <button onClick={() => scroll(1)} aria-label="Scroll right" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white hover:border-ink"><ArrowRight size={18} /></button>
        </div>
      </div>
      <div ref={ref} className="container-x no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto sm:gap-6">
        {list.map((p) => (
          <div key={p.id} className="w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-[calc(25%-18px)]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------- Brand story ---------- */
export function Story() {
  return (
    <section id="story" className="bg-sand">
      <div className="container-x grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <img src={img('1490481651871-ab68de25d43d', 1100)} alt="Neutral-toned pieces hanging in the Maison Aurèle atelier" loading="lazy" className="aspect-[4/5] w-full object-cover lg:aspect-[5/6]" />
          <div className="absolute -bottom-6 right-6 hidden bg-gold-deep px-6 py-5 text-cream sm:block">
            <p className="font-display text-4xl">Since 1987</p>
            <p className="text-[12px] uppercase tracking-[0.16em] text-cream/85">Florence · Paris · Lagos</p>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="The Atelier" title="Forty hours of handwork in every Sienna bag.">
            Full-grain calfskin, saddle-stitched by a single artisan from first cut to final edge paint. We make fewer pieces so each one can be made properly — and repaired for life.
          </SectionHeading>
          <dl className="grid grid-cols-3 gap-4 border-y border-sand-deep py-6">
            {[['40h', 'Handwork per bag'], ['12', 'Master artisans'], ['∞', 'Lifetime repairs']].map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-4xl text-gold-deep sm:text-5xl">{n}</dd>
                <dd className="mt-1 text-[12px] text-muted sm:text-[13px]">{l}</dd>
              </div>
            ))}
          </dl>
          <Link to="/shop?category=Leather" className="btn-primary self-start">Explore leather goods <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  )
}

/* ---------- Testimonials ---------- */
export function Testimonials() {
  return (
    <section className="container-x py-16 sm:py-24">
      <SectionHeading eyebrow="Client stories" title="Loved, worn & kept" align="center" />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="flex flex-col gap-5 border border-line bg-white p-7 sm:p-8">
            <Quote size={28} strokeWidth={1.2} className="text-gold" aria-hidden="true" />
            <div className="flex gap-0.5" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={15} className="fill-gold text-gold" aria-hidden="true" />)}
            </div>
            <blockquote className="font-display text-xl leading-snug">“{t.quote}”</blockquote>
            <figcaption className="mt-auto flex items-center gap-3 border-t border-line pt-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blush font-display text-lg">{t.name[0]}</span>
              <span>
                <span className="block text-sm font-semibold">{t.name} · {t.location}</span>
                <span className="block text-[12px] text-muted">Purchased {t.product}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

/* ---------- Lookbook / social gallery ---------- */
export function Lookbook() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-x">
        <SectionHeading eyebrow="#MaisonAurele" title="Worn by you" align="center">Tag us to be featured in our community gallery.</SectionHeading>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {lookbook.map((id, i) => (
            <a key={id} href="#" className={`group relative overflow-hidden bg-sand ${i % 3 === 1 ? 'lg:translate-y-8' : ''}`} aria-label="View post on Instagram">
              <img src={img(id, 500)} alt="" loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 flex items-center justify-center bg-ink/0 text-cream opacity-0 transition group-hover:bg-ink/35 group-hover:opacity-100"><Instagram size={26} strokeWidth={1.5} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Journal ---------- */
export function Journal() {
  return (
    <section id="journal" className="container-x py-16 sm:py-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="The Journal" title="Stories from the Maison" />
        <a href="#journal" className="inline-flex items-center gap-2 border-b border-ink pb-1 text-[12px] font-bold uppercase tracking-[0.14em] hover:text-gold-deep">Read the journal <ArrowRight size={15} /></a>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {journal.map((j) => (
          <article key={j.title} className="group">
            <a href="#journal" className="block overflow-hidden bg-sand">
              <img src={img(j.image, 800)} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
            </a>
            <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-deep">{j.tag} · <span className="text-muted">{j.read}</span></p>
            <h3 className="mt-2 font-display text-2xl leading-snug group-hover:text-gold-deep"><a href="#journal">{j.title}</a></h3>
            <p className="mt-2 text-[15px] text-ink-soft">{j.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
