import Hero from '../sections/Hero'
import { BestSellers, Categories, EditorialBanner, FeaturedProducts, Journal, Lookbook, Perks, Story, Testimonials } from '../sections/HomeSections'
import { Newsletter } from '../components/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <Perks />
      <Categories />
      <FeaturedProducts />
      <EditorialBanner />
      <BestSellers />
      <Story />
      <Testimonials />
      <Lookbook />
      <Journal />
      <Newsletter />
    </>
  )
}
