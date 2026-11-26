import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container-x flex flex-col items-center gap-4 py-28 text-center">
      <p className="eyebrow">404</p>
      <h1 className="font-display text-5xl">This page has moved on.</h1>
      <p className="text-muted">The piece you’re looking for may no longer be available.</p>
      <Link to="/shop" className="btn-primary mt-2">Browse the collection</Link>
    </section>
  )
}
