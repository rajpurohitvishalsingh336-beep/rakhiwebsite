"use client"

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const slides = [
  {
    id: 1,
    title: 'Raksha Bandhan Special',
    subtitle: 'Celebrate the Bond of Love',
    description: 'Discover our exclusive Rakhi collection with premium designs and heartfelt gifts for your beloved siblings.',
    cta: 'Shop Rakhi Collection',
    href: '/shop?category=Rakhi',
    image: '/images/hero-1.jpg',
  },
  {
    id: 2,
    title: 'Festive Gift Hampers',
    subtitle: 'Perfect Gifts for Every Occasion',
    description: 'Curated gift boxes filled with premium dry fruits, chocolates, and festive delights. Make every celebration memorable.',
    cta: 'Explore Gifts',
    href: '/shop?category=Gifts',
    image: '/images/hero-2.jpg',
  },
  {
    id: 3,
    title: 'Premium Stationery',
    subtitle: 'Express Your Creativity',
    description: 'Beautiful journals, calligraphy sets, and art supplies. Perfect for gifting or personal use.',
    cta: 'Browse Collection',
    href: '/shop?category=Stationery',
    image: '/images/hero-3.jpg',
  },
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="relative h-[85vh] min-h-[600px] overflow-hidden pt-[120px]">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={cn(
            'absolute inset-0 transition-opacity duration-1000',
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          )}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative h-full container mx-auto px-4 flex items-center">
            <div className="max-w-2xl text-background">
              <p className={cn(
                'text-accent font-medium tracking-wider uppercase mb-4 transition-all duration-700 delay-200',
                index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              )}>
                {slide.subtitle}
              </p>
              <h1 className={cn(
                'font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight transition-all duration-700 delay-300',
                index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              )}>
                {slide.title}
              </h1>
              <p className={cn(
                'text-lg md:text-xl text-background/80 mb-8 max-w-lg transition-all duration-700 delay-400',
                index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              )}>
                {slide.description}
              </p>
              <div className={cn(
                'flex flex-wrap gap-4 transition-all duration-700 delay-500',
                index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              )}>
                <Link href={slide.href}>
                  <Button size="lg" className="group">
                    {slide.cta}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/shop">
                  <Button size="lg" variant="outline" className="bg-transparent border-background/30 text-background hover:bg-background/10">
                    View All Products
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-background/20 backdrop-blur-sm flex items-center justify-center text-background hover:bg-background/40 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-background/20 backdrop-blur-sm flex items-center justify-center text-background hover:bg-background/40 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              'w-3 h-3 rounded-full transition-all duration-300',
              index === currentSlide
                ? 'bg-primary w-8'
                : 'bg-background/50 hover:bg-background/80'
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
