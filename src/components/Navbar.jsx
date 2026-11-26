import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'

const links = [
  { label: 'New In', to: '/shop' },
  { label: 'Watches', to: '/shop?category=Watches' },
  { label: 'Leather', to: '/shop?category=Leather' },
  { label: 'Jewellery', to: '/shop?category=Jewellery' },
  { label: 'Beauty', to: '/shop?category=Beauty' },
  { label: 'Eyewear', to: '/shop?category=Eyewear' },
]

const iconBase = 'relative h-11 w-11 items-center justify-center text-ink transition-colors hover:text-gold-deep'
const iconBtn = `${iconBase} inline-flex`

export default function Navbar() {
  const { count, wishlist, setCartOpen, setSearchOpen } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  return (
    <header className={`sticky top-0 z-40 border-b transition-all duration-300 ${scrolled ? 'border-line bg-cream/90 shadow-[0_8px_30px_rgba(30,26,23,0.05)] backdrop-blur-md' : 'border-transparent bg-cream'}`}>
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <div className="flex items-center gap-1 lg:hidden">
          <button className={iconBtn} aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <Menu size={22} strokeWidth={1.5} />
          </button>
          <button className={iconBtn} aria-label="Search" onClick={() => setSearchOpen(true)}>
            <Search size={20} strokeWidth={1.5} />
          </button>
        </div>

        <Link to="/" className="whitespace-nowrap font-display text-[16px] font-semibold tracking-[0.18em] sm:text-[23px] sm:tracking-[0.24em] lg:min-w-[220px]">
          MAISON AURÈLE
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <NavLink key={l.label} to={l.to} className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-gold-deep">
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-0.5 lg:min-w-[220px]">
          <button
            onClick={() => setSearchOpen(true)}
            className="mr-2 hidden h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-[13px] text-muted transition hover:border-ink lg:inline-flex"
          >
            <Search size={16} strokeWidth={1.6} />
            Search
            <kbd className="ml-3 rounded border border-line px-1.5 text-[11px] font-sans">/</kbd>
          </button>
          <button className={`${iconBase} hidden sm:inline-flex`} aria-label="Account">
            <User size={20} strokeWidth={1.5} />
          </button>
          <Link to="/shop?wishlist=1" className={`${iconBase} hidden sm:inline-flex`} aria-label={`Wishlist, ${wishlist.length} items`}>
            <Heart size={20} strokeWidth={1.5} />
            {wishlist.length > 0 && <span className="absolute right-1.5 top-2 h-2 w-2 rounded-full bg-coral" />}
          </Link>
          <button className={iconBtn} aria-label={`Open shopping bag, ${count} items`} onClick={() => setCartOpen(true)}>
            <ShoppingBag size={21} strokeWidth={1.5} />
            {count > 0 && (
              <span key={count} className="animate-fade-in absolute right-0.5 top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold-deep px-1 text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button aria-label="Close menu" className="animate-fade-in absolute inset-0 bg-ink/40" onClick={() => setMenuOpen(false)} />
          <div className="animate-fade-up absolute inset-y-0 left-0 flex w-[min(360px,88%)] flex-col bg-cream">
            <div className="flex h-[72px] items-center justify-between border-b border-line px-5">
              <span className="font-display text-lg font-semibold tracking-[0.22em]">MENU</span>
              <button className={iconBtn} aria-label="Close menu" onClick={() => setMenuOpen(false)}>
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex flex-col px-5 py-4">
              {links.map((l) => (
                <Link key={l.label} to={l.to} onClick={() => setMenuOpen(false)} className="border-b border-line py-4 font-display text-2xl">
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-3 bg-sand p-5 text-sm">
              <Link to="/shop?wishlist=1" onClick={() => setMenuOpen(false)} className="flex items-center gap-3"><Heart size={18} strokeWidth={1.5} /> Wishlist ({wishlist.length})</Link>
              <span className="flex items-center gap-3"><User size={18} strokeWidth={1.5} /> Sign in</span>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
