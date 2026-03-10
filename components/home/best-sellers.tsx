import Link from 'next/link'
import { ArrowRight, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/product-card'
import { getBestSellers } from '@/lib/products'

export function BestSellers() {
  const products = getBestSellers()

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-primary font-medium tracking-wider uppercase mb-2">
              <TrendingUp className="h-5 w-5" />
              <span>Trending Now</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Best Selling Products
            </h2>
            <p className="text-muted-foreground max-w-2xl">
              Our most loved items, trusted by thousands of happy customers across India.
            </p>
          </div>
          <Link href="/shop" className="shrink-0">
            <Button variant="outline" className="group">
              View All Products
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Special Offer Banner */}
        <div className="mt-16 rounded-2xl bg-gradient-to-r from-primary to-accent p-8 md:p-12 text-center">
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Special Festive Offer
          </h3>
          <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
            Get 20% off on orders above Rs. 999. Use code FESTIVE20 at checkout via WhatsApp.
            Limited time offer!
          </p>
          <Link href="/shop">
            <Button size="lg" variant="secondary" className="group">
              Shop Now & Save
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
