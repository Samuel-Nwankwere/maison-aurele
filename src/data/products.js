// Dummy catalogue for the concept store. All products are fictional.
// Photography: Unsplash (https://unsplash.com) — free to use under the Unsplash License.

export const img = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const categories = [
  { name: 'Watches', image: '1524592094714-0f0654e20314', blurb: 'Automatic & chronograph' },
  { name: 'Leather', image: '1590874103328-eac38a683ce7', blurb: 'Bags & small goods' },
  { name: 'Jewellery', image: '1605100804763-247f67b3557e', blurb: '18k gold & fine stones' },
  { name: 'Beauty', image: '1588405748880-12d1d2a59f75', blurb: 'Fragrance & skincare' },
  { name: 'Eyewear', image: '1577803645773-f96470509666', blurb: 'Hand-polished acetate' },
  { name: 'Shoes', image: '1543163521-1bf539c55dd2', blurb: 'Made in Florence' },
]

export const products = [
  { id: 'aurele-classique-38', name: 'Aurèle Classique 38', category: 'Watches', price: 4850, detail: 'Automatic · Leather strap', image: '1524592094714-0f0654e20314', tag: 'Bestseller', bestseller: true,
    description: 'A slim 38 mm case with a sunray ivory dial, hand-applied indices and a 72-hour power reserve. Finished on a supple taupe calfskin strap.' },
  { id: 'rose-chronograph', name: 'Rosé Chronograph', category: 'Watches', price: 5600, detail: 'Rose gold PVD · 41 mm', image: '1522312346375-d1a52e2b99b3', tag: 'New',
    description: 'Twin sub-dials, a blush-toned face and a brushed rose-gold bracelet. A dress chronograph that moves easily from day to evening.' },
  { id: 'noir-heritage-40', name: 'Noir Heritage 40', category: 'Watches', price: 3950, detail: 'Steel bracelet · 40 mm', image: '1547996160-81dfa63595aa',
    description: 'Our most versatile piece: a smoked dial, polished bezel and an integrated steel bracelet with a micro-adjust clasp.' },
  { id: 'azure-diver', name: 'Azure Diver 42', category: 'Watches', price: 4200, detail: 'Water resistant 200 m', image: '1619134778706-7015533a6150',
    description: 'A deep-blue dial, luminous hands and a navy strap. Built for the water, refined enough for the city.' },
  { id: 'sienna-top-handle', name: 'Sienna Top-Handle', category: 'Leather', price: 2390, detail: 'Patent calfskin · Scarlet', image: '1584917865442-de89df76afd3', tag: 'Bestseller', bestseller: true,
    description: 'Structured, saddle-stitched and finished with a polished turn-lock. Forty hours of handwork in every bag.' },
  { id: 'capri-woven', name: 'Capri Woven Bag', category: 'Leather', price: 1680, detail: 'Hand-woven · Tangerine', image: '1590874103328-eac38a683ce7', tag: 'New', bestseller: true,
    description: 'Hand-woven by artisans on the Amalfi coast, with a leather top handle and suede-lined interior.' },
  { id: 'blush-chain', name: 'Blush Chain Bag', category: 'Leather', price: 1250, detail: 'Smooth leather · Rosé', image: '1566150905458-1bf1fc113f0d',
    description: 'A compact flap bag with a chevron inlay and a fine chain strap that wears on the shoulder or across the body.' },
  { id: 'atelier-bifold', name: 'Atelier Bifold Wallet', category: 'Leather', price: 340, detail: 'Vegetable-tanned · Chestnut', image: '1627123424574-724758594e93',
    description: 'Vegetable-tanned leather that deepens with age. Six card slots and a full-length note compartment.' },
  { id: 'nuit-dambre', name: "Nuit d'Ambre", category: 'Beauty', price: 295, detail: 'Eau de parfum · 100 ml', image: '1588405748880-12d1d2a59f75', tag: 'Bestseller', bestseller: true,
    description: 'Warm amber, smoked vanilla and a whisper of saffron. A long-lasting evening fragrance in a hand-cut glass flacon.' },
  { id: 'botanique-face-oil', name: 'Botanique Face Oil', category: 'Beauty', price: 140, detail: 'Rosehip & squalane · 30 ml', image: '1617897903246-719242758050',
    description: 'A lightweight, fast-absorbing oil that restores radiance overnight. Cold-pressed botanicals, no added fragrance.' },
  { id: 'riviera-round', name: 'Riviera Round', category: 'Eyewear', price: 480, detail: 'Gold metal · Green lens', image: '1511499767150-a48a237f0083',
    description: 'A fine gold round frame with mineral-glass green lenses and adjustable nose pads. Comes in a leather case.' },
  { id: 'ondine-acetate', name: 'Ondine Acetate', category: 'Eyewear', price: 420, detail: 'Crystal acetate · Amber lens', image: '1577803645773-f96470509666', tag: 'New',
    description: 'Hand-polished crystal acetate with warm amber lenses — the frame of the summer.' },
  { id: 'solene-halo', name: 'Solène Halo Ring', category: 'Jewellery', price: 3200, detail: '18k rose gold · 0.5 ct', image: '1605100804763-247f67b3557e', tag: 'Limited', bestseller: true,
    description: 'A brilliant-cut centre stone framed by a halo of pavé diamonds on a split-shank band of 18k rose gold.' },
  { id: 'perle-necklace', name: 'Perle Necklace', category: 'Jewellery', price: 1890, detail: 'Freshwater pearls · 45 cm', image: '1515562141207-7a88fb7ce338',
    description: 'Hand-knotted freshwater pearls with an 18k white gold clasp. A modern heirloom.' },
  { id: 'lune-bracelet', name: 'Lune Bracelet', category: 'Jewellery', price: 1420, detail: '18k rose gold · Pavé', image: '1611591437281-460bfbe1220a',
    description: 'A flexible bracelet of interlocking rose-gold links, each set with micro-pavé stones.' },
  { id: 'soleil-hoops', name: 'Soleil Hoops', category: 'Jewellery', price: 760, detail: '18k gold vermeil', image: '1617038220319-276d3cfab638',
    description: 'Sculpted, chunky hoops with a high-polish finish. Light enough to wear all day.' },
  { id: 'bloom-stiletto', name: 'Bloom Stiletto', category: 'Shoes', price: 890, detail: 'Printed satin · 95 mm', image: '1543163521-1bf539c55dd2', tag: 'New',
    description: 'A pointed-toe pump in hand-printed floral satin on a sculpted 95 mm heel. Leather-lined and cushioned.' },
]

export const getProduct = (id) => products.find((p) => p.id === id)

// Simple multi-word search across name, category, detail and description.
export function searchProducts(query, list = products) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  if (!terms.length) return list
  return list
    .map((p) => {
      const hay = `${p.name} ${p.category} ${p.detail} ${p.description}`.toLowerCase()
      if (!terms.every((t) => hay.includes(t))) return null
      // Rank name matches above description matches
      const score = terms.reduce((s, t) => s + (p.name.toLowerCase().includes(t) ? 3 : 0) + (p.category.toLowerCase().includes(t) ? 2 : 0) + 1, 0)
      return { p, score }
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.p)
}

export const popularSearches = ['Watches', 'Rose gold', 'Bag', 'Pearls', 'Fragrance', 'Sunglasses']

export const testimonials = [
  { quote: 'The Classique arrived in the most beautiful box I have ever opened. It feels like it was made just for me.', name: 'Amara O.', location: 'Lagos', product: 'Aurèle Classique 38' },
  { quote: 'I have carried the Sienna every day for a year and it only looks better. Worth every penny.', name: 'Chloé M.', location: 'Paris', product: 'Sienna Top-Handle' },
  { quote: 'Client care resized my ring in three days and sent a handwritten note. That is real luxury.', name: 'Daniel K.', location: 'London', product: 'Solène Halo Ring' },
]

export const journal = [
  { title: 'Inside the Florence atelier', excerpt: 'Forty hours, one artisan and the slow craft behind the Sienna bag.', image: '1434389677669-e08b4cac3105', tag: 'Craft', read: '6 min read' },
  { title: 'How to build a capsule wardrobe', excerpt: 'Ten pieces, endless combinations — our stylists share their rules.', image: '1558769132-cb1aea458c5e', tag: 'Style', read: '4 min read' },
  { title: 'Caring for fine leather', excerpt: 'Simple rituals that keep your leather goods beautiful for decades.', image: '1556905055-8f358a7a47b2', tag: 'Care', read: '3 min read' },
]

export const lookbook = [
  '1496747611176-843222e1e57c',
  '1469334031218-e382a71b716b',
  '1509631179647-0177331693ae',
  '1515886657613-9f3515b0c78f',
  '1434389677669-e08b4cac3105',
  '1445205170230-053b83016050',
]
