import { Check } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export default function Toast() {
  const { toast, setCartOpen, cartOpen } = useStore()
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-[70] flex justify-center px-4">
      {toast && !cartOpen && (
        <div className="animate-fade-up pointer-events-auto flex items-center gap-3 bg-ink py-3 pl-4 pr-2 text-sm text-cream shadow-xl">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold"><Check size={14} className="text-ink" /></span>
          <span>{toast}</span>
          <button onClick={() => setCartOpen(true)} className="h-9 px-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-gold underline-offset-4 hover:underline">View bag</button>
        </div>
      )}
    </div>
  )
}
