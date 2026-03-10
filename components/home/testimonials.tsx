"use client"

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import { cn } from '@/lib/utils'

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    text: 'The Rakhi collection is absolutely stunning! My brother loved the designer Rakhi I ordered. The packaging was beautiful and delivery was super fast. Will definitely order again!',
    image: '/images/customer-1.jpg',
  },
  {
    id: 2,
    name: 'Rahul Verma',
    location: 'Delhi',
    rating: 5,
    text: 'Ordered a gift hamper for my sister and she was thrilled! The quality of products exceeded my expectations. WhatsApp ordering made everything so convenient.',
    image: '/images/customer-2.jpg',
  },
  {
    id: 3,
    name: 'Anjali Patel',
    location: 'Ahmedabad',
    rating: 5,
    text: 'Best festive shopping experience! The stationery set I bought is premium quality. Customer service was excellent and they helped me customize my order.',
    image: '/images/customer-3.jpg',
  },
  {
    id: 4,
    name: 'Vikram Singh',
    location: 'Bangalore',
    rating: 5,
    text: 'Vishal Festive Hub never disappoints. Ive been ordering for 2 years now. Their Rakhi designs are unique and prices are very reasonable. Highly recommended!',
    image: '/images/customer-4.jpg',
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const displayCount = 2

  const next = () => {
    setCurrentIndex((prev) => 
      (prev + displayCount) >= testimonials.length ? 0 : prev + displayCount
    )
  }

  const prev = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? Math.max(0, testimonials.length - displayCount) : Math.max(0, prev - displayCount)
    )
  }

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + displayCount)

  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-medium tracking-wider uppercase mb-2">
            Happy Customers
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us for their festive shopping needs.
          </p>
        </div>

        {/* Testimonials */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-card rounded-2xl p-6 md:p-8 shadow-sm border border-border"
              >
                {/* Quote Icon */}
                <Quote className="h-10 w-10 text-primary/20 mb-4" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                
                {/* Text */}
                <p className="text-foreground mb-6 leading-relaxed">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                
                {/* Customer Info */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-muted overflow-hidden relative">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-border bg-card flex items-center justify-center hover:bg-muted transition-colors"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-border bg-card flex items-center justify-center hover:bg-muted transition-colors"
              aria-label="Next testimonials"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: '10,000+', label: 'Happy Customers' },
            { value: '15,000+', label: 'Orders Delivered' },
            { value: '4.9/5', label: 'Average Rating' },
            { value: '500+', label: 'Products' },
          ].map((stat) => (
            <div key={stat.label} className="bg-card rounded-xl p-6 border border-border">
              <p className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2">
                {stat.value}
              </p>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
