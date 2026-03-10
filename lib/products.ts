import { Product } from '@/context/cart-context'

export const products: Product[] = [
  // Rakhi Collection
  {
    id: 'rakhi-001',
    name: 'Premium Golden Thread Rakhi',
    price: 299,
    originalPrice: 399,
    image: '/images/rakhi-1.jpg',
    category: 'Rakhi',
    rating: 4.8,
    reviews: 156,
    description: 'Beautifully crafted golden thread rakhi with traditional motifs and premium beads. Perfect for expressing your love this Raksha Bandhan.',
    inStock: true,
  },
  {
    id: 'rakhi-002',
    name: 'Designer Pearl Rakhi Set',
    price: 449,
    originalPrice: 599,
    image: '/images/rakhi-2.jpg',
    category: 'Rakhi',
    rating: 4.9,
    reviews: 89,
    description: 'Elegant pearl-studded rakhi set with matching lumba for bhabhi. Comes in a beautiful gift box.',
    inStock: true,
  },
  {
    id: 'rakhi-003',
    name: 'Kids Cartoon Rakhi Pack',
    price: 199,
    originalPrice: 249,
    image: '/images/rakhi-3.jpg',
    category: 'Rakhi',
    rating: 4.7,
    reviews: 234,
    description: 'Fun and colorful cartoon character rakhis perfect for little brothers. Pack of 3 rakhis.',
    inStock: true,
  },
  {
    id: 'rakhi-004',
    name: 'Silver Plated Om Rakhi',
    price: 599,
    originalPrice: 799,
    image: '/images/rakhi-4.jpg',
    category: 'Rakhi',
    rating: 4.9,
    reviews: 67,
    description: 'Sacred Om symbol rakhi with silver plating. Brings blessings and protection to your brother.',
    inStock: true,
  },
  {
    id: 'rakhi-005',
    name: 'Handmade Kundan Rakhi',
    price: 349,
    originalPrice: 449,
    image: '/images/rakhi-5.jpg',
    category: 'Rakhi',
    rating: 4.6,
    reviews: 112,
    description: 'Exquisite handmade kundan rakhi with intricate stone work. A masterpiece of craftsmanship.',
    inStock: true,
  },
  // Festive Gifts
  {
    id: 'gift-001',
    name: 'Premium Dry Fruit Gift Box',
    price: 899,
    originalPrice: 1199,
    image: '/images/gift-1.jpg',
    category: 'Gifts',
    rating: 4.8,
    reviews: 203,
    description: 'Luxurious gift box containing assorted premium dry fruits including almonds, cashews, pistachios, and raisins.',
    inStock: true,
  },
  {
    id: 'gift-002',
    name: 'Festive Chocolate Hamper',
    price: 1299,
    originalPrice: 1599,
    image: '/images/gift-2.jpg',
    category: 'Gifts',
    rating: 4.9,
    reviews: 178,
    description: 'Delightful hamper with assorted premium chocolates, perfect for gifting during festivals.',
    inStock: true,
  },
  {
    id: 'gift-003',
    name: 'Traditional Pooja Thali Set',
    price: 749,
    originalPrice: 999,
    image: '/images/gift-3.jpg',
    category: 'Gifts',
    rating: 4.7,
    reviews: 145,
    description: 'Complete pooja thali set with kalash, diya, and all essentials for rakhi ceremony.',
    inStock: true,
  },
  {
    id: 'gift-004',
    name: 'Decorative Candle Set',
    price: 449,
    originalPrice: 599,
    image: '/images/gift-4.jpg',
    category: 'Gifts',
    rating: 4.5,
    reviews: 89,
    description: 'Set of 6 beautifully designed decorative candles with festive fragrances.',
    inStock: true,
  },
  {
    id: 'gift-005',
    name: 'Silver Coin Gift Set',
    price: 1599,
    originalPrice: 1999,
    image: '/images/gift-5.jpg',
    category: 'Gifts',
    rating: 4.9,
    reviews: 67,
    description: 'Pure silver coin set with Lakshmi and Ganesha engravings. Perfect for auspicious occasions.',
    inStock: true,
  },
  // Stationery
  {
    id: 'stat-001',
    name: 'Premium Journal Set',
    price: 399,
    originalPrice: 499,
    image: '/images/stat-1.jpg',
    category: 'Stationery',
    rating: 4.6,
    reviews: 134,
    description: 'Set of 3 premium hardcover journals with beautiful festive designs.',
    inStock: true,
  },
  {
    id: 'stat-002',
    name: 'Calligraphy Pen Set',
    price: 599,
    originalPrice: 799,
    image: '/images/stat-2.jpg',
    category: 'Stationery',
    rating: 4.8,
    reviews: 78,
    description: 'Professional calligraphy pen set with multiple nibs and ink bottles.',
    inStock: true,
  },
  {
    id: 'stat-003',
    name: 'Festive Greeting Cards Pack',
    price: 249,
    originalPrice: 349,
    image: '/images/stat-3.jpg',
    category: 'Stationery',
    rating: 4.5,
    reviews: 256,
    description: 'Pack of 12 beautifully designed greeting cards for all festive occasions.',
    inStock: true,
  },
  {
    id: 'stat-004',
    name: 'Art Supply Gift Box',
    price: 899,
    originalPrice: 1199,
    image: '/images/stat-4.jpg',
    category: 'Stationery',
    rating: 4.7,
    reviews: 45,
    description: 'Complete art supply set with colors, brushes, sketchbook, and more.',
    inStock: true,
  },
  {
    id: 'stat-005',
    name: 'Decorative Washi Tape Set',
    price: 299,
    originalPrice: 399,
    image: '/images/stat-5.jpg',
    category: 'Stationery',
    rating: 4.4,
    reviews: 123,
    description: 'Set of 10 decorative washi tapes with festive patterns and designs.',
    inStock: true,
  },
]

export const categories = ['All', 'Rakhi', 'Gifts', 'Stationery']

export function getProductById(id: string): Product | undefined {
  return products.find(product => product.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'All') return products
  return products.filter(product => product.category === category)
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.rating >= 4.8).slice(0, 4)
}

export function getBestSellers(): Product[] {
  return [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 4)
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase()
  return products.filter(
    product =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.category.toLowerCase().includes(lowercaseQuery) ||
      product.description?.toLowerCase().includes(lowercaseQuery)
  )
}
