import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { getProduct } from '../data/products'
import { FREE_SHIPPING_AT, SHIPPING_FEE } from '../utils/format'

const StoreContext = createContext(null)
const STORAGE_KEY = 'maison-aurele:v1'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* storage unavailable */ }
  return { cart: [], wishlist: [] }
}

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const existing = state.cart.find((i) => i.id === action.id)
      const cart = existing
        ? state.cart.map((i) => (i.id === action.id ? { ...i, qty: Math.min(i.qty + action.qty, 10) } : i))
        : [...state.cart, { id: action.id, qty: action.qty }]
      return { ...state, cart }
    }
    case 'setQty': {
      const cart = state.cart
        .map((i) => (i.id === action.id ? { ...i, qty: Math.min(action.qty, 10) } : i))
        .filter((i) => i.qty > 0)
      return { ...state, cart }
    }
    case 'remove':
      return { ...state, cart: state.cart.filter((i) => i.id !== action.id) }
    case 'clear':
      return { ...state, cart: [] }
    case 'toggleWish': {
      const has = state.wishlist.includes(action.id)
      return { ...state, wishlist: has ? state.wishlist.filter((w) => w !== action.id) : [...state.wishlist, action.id] }
    }
    default:
      return state
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef()

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) } catch { /* ignore */ }
  }, [state])

  const showToast = useCallback((message) => {
    clearTimeout(toastTimer.current)
    setToast(message)
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const addToCart = useCallback((id, qty = 1) => {
    dispatch({ type: 'add', id, qty })
    const p = getProduct(id)
    showToast(`${p?.name ?? 'Item'} added to your bag`)
  }, [showToast])

  const items = useMemo(
    () => state.cart.map((i) => ({ ...getProduct(i.id), qty: i.qty })).filter((i) => i.id),
    [state.cart]
  )
  const count = items.reduce((s, i) => s + i.qty, 0)
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE
  const total = subtotal + shipping

  const value = {
    items, count, subtotal, shipping, total,
    wishlist: state.wishlist,
    addToCart,
    setQty: (id, qty) => dispatch({ type: 'setQty', id, qty }),
    removeFromCart: (id) => dispatch({ type: 'remove', id }),
    clearCart: () => dispatch({ type: 'clear' }),
    toggleWish: (id) => dispatch({ type: 'toggleWish', id }),
    cartOpen, setCartOpen, searchOpen, setSearchOpen,
    toast, showToast,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>')
  return ctx
}
