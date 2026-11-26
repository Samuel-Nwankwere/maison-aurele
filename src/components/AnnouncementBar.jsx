import { useEffect, useState } from 'react'

const messages = [
  'Complimentary shipping on orders over $500',
  'Free returns within 30 days',
  'Complimentary engraving on all watches',
]

export default function AnnouncementBar() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % messages.length), 4000)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="bg-blush text-ink">
      <p key={i} aria-live="polite" className="container-x animate-fade-in py-2.5 text-center text-[12px] font-medium tracking-[0.08em]">
        {messages[i]}
      </p>
    </div>
  )
}
