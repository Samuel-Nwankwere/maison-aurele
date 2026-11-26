import { Link } from 'react-router-dom'
import { ArrowRight, Star } from 'lucide-react'
import { img } from '../data/products'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-sand">
      {/* soft decorative circle */}
      <div aria-hidden="true" className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-blush/70 blur-0" />
      <div className="container-x relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
        <div className="animate-fade-up flex flex-col gap-6">
          <p className="eyebrow">Spring / Summer 2027 Collection</p>
          <h1 className="font-display text-[46px] leading-[1.02] tracking-[-0.01em] sm:text-7xl xl:text-[88px]">
            Quiet luxury, <em className="font-normal text-gold-deep">crafted</em> to endure.
          </h1>
          <p className="max-w-[480px] text-base leading-relaxed text-ink-soft sm:text-lg">
            Timepieces, leather goods and fine jewellery — made in small numbers by artisans who still measure their work in hours, not units.
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <Link to="/shop" className="btn-primary h-14 px-9">Shop the collection <ArrowRight size={16} /></Link>
            <a href="#story" className="btn-outline h-14 px-9">Discover the atelier</a>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-sand-deep pt-6">
            <div>
              <p className="font-display text-3xl">Florence</p>
              <p className="text-[12px] text-muted">Hand-finished in Italy</p>
            </div>
            <div>
              <p className="font-display text-3xl">Lifetime</p>
              <p className="text-[12px] text-muted">Care &amp; repair service</p>
            </div>
            <div>
              <p className="flex items-center gap-1 font-display text-3xl">4.9 <Star size={18} className="fill-gold text-gold" /></p>
              <p className="text-[12px] text-muted">Average client rating</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="animate-fade-up overflow-hidden [animation-delay:120ms] sm:ml-16">
            <img
              src={img('1483985988355-763728e1935b', 1100)}
              alt="A woman in a burgundy coat carrying shopping bags"
              className="aspect-[4/5] w-full object-cover"
              fetchPriority="high"
            />
          </div>
          <div className="animate-fade-up absolute -bottom-6 left-0 hidden w-[42%] border-[6px] border-sand [animation-delay:260ms] sm:block">
            <img src={img('1524592094714-0f0654e20314', 500)} alt="The Aurèle Classique 38 watch" className="aspect-square w-full object-cover" />
          </div>
          <Link
            to="/product/aurele-classique-38"
            className="animate-fade-up absolute bottom-4 right-4 flex items-center gap-4 bg-cream/95 p-3 pr-5 shadow-xl backdrop-blur [animation-delay:380ms] hover:bg-white sm:bottom-10 sm:right-[-16px]"
          >
            <img src={img('1524592094714-0f0654e20314', 160)} alt="" className="h-14 w-14 object-cover" />
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Featured</span>
              <span className="block font-display text-lg leading-tight">Aurèle Classique 38</span>
              <span className="text-sm font-semibold">$4,850</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
