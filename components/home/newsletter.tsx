"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Gift, Sparkles, Check } from "lucide-react"
import { toast } from "sonner"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      toast.success("Welcome to Vishal Festive Hub!", {
        description: "You'll receive exclusive offers and festive updates."
      })
      setEmail("")
    }
  }

  return (
    <section className="py-20 px-4 bg-primary relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-primary-foreground" />
        <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-primary-foreground" />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 rounded-full bg-primary-foreground" />
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Gift className="h-6 w-6 text-primary-foreground" />
            <span className="text-primary-foreground/90 text-sm font-medium uppercase tracking-wider">
              Join Our Family
            </span>
            <Gift className="h-6 w-6 text-primary-foreground" />
          </div>

          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4 text-balance">
            Get Exclusive Festive Offers
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto text-pretty">
            Subscribe to our newsletter and be the first to know about new arrivals, 
            special discounts, and festive season surprises!
          </p>

          {isSubscribed ? (
            <div className="flex items-center justify-center gap-3 text-primary-foreground">
              <div className="w-12 h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <Check className="h-6 w-6" />
              </div>
              <span className="text-lg font-medium">Thank you for subscribing!</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60 focus:border-primary-foreground focus:ring-primary-foreground"
              />
              <Button 
                type="submit"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 gap-2"
              >
                <Sparkles className="h-4 w-4" />
                Subscribe
              </Button>
            </form>
          )}

          <p className="text-primary-foreground/60 text-xs mt-4">
            No spam, ever. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  )
}
