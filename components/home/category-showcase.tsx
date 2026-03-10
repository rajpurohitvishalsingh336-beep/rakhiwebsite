import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const categories = [
  {
    name: 'Rakhi Collection',
    description: 'Traditional & designer Rakhis for your beloved brother',
    image: '/images/category-rakhi.jpg',
    href: '/shop?category=Rakhi',
    count: '50+ Designs',
  },
  {
    name: 'Festive Gifts',
    description: 'Curated gift hampers & premium essentials',
    image: '/images/category-gifts.jpg',
    href: '/shop?category=Gifts',
    count: '30+ Items',
  },
  {
    name: 'Stationery',
    description: 'Beautiful journals, pens & art supplies',
    image: '/images/category-stationery.jpg',
    href: '/shop?category=Stationery',
    count: '40+ Products',
  },
]

export function CategoryShowcase() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-medium tracking-wider uppercase mb-2">
            Browse Categories
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Shop by Category
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find the perfect festive items for every occasion. Quality products, 
            handpicked with care.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative h-[400px] rounded-2xl overflow-hidden"
            >
              {/* Background Image */}
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-background">
                <p className="text-accent text-sm font-medium mb-2">
                  {category.count}
                </p>
                <h3 className="font-serif text-2xl md:text-3xl font-bold mb-2 group-hover:text-accent transition-colors">
                  {category.name}
                </h3>
                <p className="text-background/80 mb-4">
                  {category.description}
                </p>
                <div className="flex items-center text-accent font-medium group-hover:gap-3 gap-2 transition-all">
                  <span>Shop Now</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
