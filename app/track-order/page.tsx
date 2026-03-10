"use client"

import { useState } from 'react'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import {
  Package,
  Search,
  ChevronRight,
  CheckCircle2,
  Circle,
  Truck,
  Box,
  PackageCheck,
  Home,
  MessageCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface OrderStatus {
  orderId: string
  status: 'received' | 'processing' | 'packed' | 'shipped' | 'delivered'
  date: string
  estimatedDelivery: string
  items: { name: string; quantity: number }[]
}

// Mock order data for demo
const mockOrders: Record<string, OrderStatus> = {
  'VFH12345': {
    orderId: 'VFH12345',
    status: 'shipped',
    date: '2026-03-08',
    estimatedDelivery: '2026-03-12',
    items: [
      { name: 'Premium Golden Thread Rakhi', quantity: 2 },
      { name: 'Premium Dry Fruit Gift Box', quantity: 1 },
    ],
  },
  'VFH67890': {
    orderId: 'VFH67890',
    status: 'processing',
    date: '2026-03-10',
    estimatedDelivery: '2026-03-15',
    items: [
      { name: 'Designer Pearl Rakhi Set', quantity: 1 },
    ],
  },
}

const statusSteps = [
  { key: 'received', label: 'Order Received', icon: CheckCircle2 },
  { key: 'processing', label: 'Processing', icon: Box },
  { key: 'packed', label: 'Packed', icon: Package },
  { key: 'shipped', label: 'Shipped', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: Home },
]

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('')
  const [phone, setPhone] = useState('')
  const [order, setOrder] = useState<OrderStatus | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [searched, setSearched] = useState(false)

  const handleSearch = () => {
    if (!orderId || !phone) {
      toast.error('Please enter both Order ID and Phone Number')
      return
    }

    setIsSearching(true)
    
    // Simulate API call
    setTimeout(() => {
      const foundOrder = mockOrders[orderId.toUpperCase()]
      if (foundOrder) {
        setOrder(foundOrder)
        toast.success('Order found!')
      } else {
        setOrder(null)
        toast.error('Order not found. Please check your details.')
      }
      setSearched(true)
      setIsSearching(false)
    }, 1000)
  }

  const getStatusIndex = (status: string) => {
    return statusSteps.findIndex(step => step.key === status)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Breadcrumbs */}
      <div className="pt-[130px] bg-muted">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Track Order</span>
          </nav>
        </div>
      </div>

      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <Package className="h-16 w-16 text-primary mx-auto mb-4" />
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Track Your Order
            </h1>
            <p className="text-muted-foreground max-w-md mx-auto">
              Enter your order ID and phone number to track your order status in real-time.
            </p>
          </div>

          {/* Search Form */}
          <div className="max-w-md mx-auto bg-card border border-border rounded-xl p-6 mb-12">
            <div className="space-y-4">
              <div>
                <Label htmlFor="orderId">Order ID *</Label>
                <Input
                  id="orderId"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="e.g., VFH12345"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter registered phone number"
                  className="mt-1"
                />
              </div>
              <Button
                className="w-full"
                onClick={handleSearch}
                disabled={isSearching}
              >
                {isSearching ? (
                  'Searching...'
                ) : (
                  <>
                    <Search className="h-4 w-4 mr-2" />
                    Track Order
                  </>
                )}
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center mt-4">
              Demo: Try Order ID &quot;VFH12345&quot; or &quot;VFH67890&quot; with any phone number
            </p>
          </div>

          {/* Order Status */}
          {searched && (
            <>
              {order ? (
                <div className="max-w-3xl mx-auto">
                  {/* Order Info */}
                  <div className="bg-card border border-border rounded-xl p-6 mb-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                      <div>
                        <p className="text-sm text-muted-foreground">Order ID</p>
                        <p className="text-lg font-semibold text-foreground">{order.orderId}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Order Date</p>
                        <p className="text-lg font-semibold text-foreground">
                          {new Date(order.date).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Expected Delivery</p>
                        <p className="text-lg font-semibold text-primary">
                          {new Date(order.estimatedDelivery).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </p>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="border-t border-border pt-4">
                      <p className="font-medium mb-3">Items in this order:</p>
                      <ul className="space-y-2">
                        {order.items.map((item, index) => (
                          <li key={index} className="flex items-center justify-between text-sm">
                            <span className="text-foreground">{item.name}</span>
                            <span className="text-muted-foreground">Qty: {item.quantity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Status Timeline */}
                  <div className="bg-card border border-border rounded-xl p-6 mb-8">
                    <h3 className="font-semibold text-lg mb-8">Order Status</h3>
                    
                    <div className="relative">
                      {/* Progress Line */}
                      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
                      <div
                        className="absolute left-6 top-0 w-0.5 bg-primary transition-all duration-500"
                        style={{
                          height: `${(getStatusIndex(order.status) / (statusSteps.length - 1)) * 100}%`,
                        }}
                      />

                      {/* Steps */}
                      <div className="space-y-8">
                        {statusSteps.map((step, index) => {
                          const isCompleted = index <= getStatusIndex(order.status)
                          const isCurrent = step.key === order.status
                          const StepIcon = step.icon

                          return (
                            <div key={step.key} className="flex items-center gap-4 relative">
                              <div
                                className={cn(
                                  'w-12 h-12 rounded-full flex items-center justify-center z-10 transition-all',
                                  isCompleted
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted text-muted-foreground'
                                )}
                              >
                                <StepIcon className={cn('h-6 w-6', isCurrent && 'animate-pulse')} />
                              </div>
                              <div>
                                <p
                                  className={cn(
                                    'font-medium',
                                    isCompleted ? 'text-foreground' : 'text-muted-foreground'
                                  )}
                                >
                                  {step.label}
                                </p>
                                {isCurrent && (
                                  <p className="text-sm text-primary">Current Status</p>
                                )}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Help Section */}
                  <div className="bg-muted rounded-xl p-6 text-center">
                    <p className="text-foreground mb-4">
                      Need help with your order?
                    </p>
                    <a
                      href={`https://wa.me/919876543210?text=Hi! I need help with my order ${order.orderId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="bg-green-600 hover:bg-green-700">
                        <MessageCircle className="h-4 w-4 mr-2 fill-current" />
                        Contact Us on WhatsApp
                      </Button>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="max-w-md mx-auto text-center">
                  <div className="bg-muted rounded-xl p-8">
                    <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      Order Not Found
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      We couldn&apos;t find an order with the details you provided. 
                      Please check your Order ID and phone number.
                    </p>
                    <a
                      href="https://wa.me/919876543210?text=Hi! I need help tracking my order."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Get Help on WhatsApp
                      </Button>
                    </a>
                  </div>
                </div>
              )}
            </>
          )}

          {/* FAQ Section */}
          <div className="max-w-2xl mx-auto mt-16">
            <h2 className="font-serif text-2xl font-bold text-foreground text-center mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: 'Where can I find my Order ID?',
                  a: 'Your Order ID was shared with you via WhatsApp when you placed your order. It starts with "VFH" followed by numbers.',
                },
                {
                  q: 'How long does delivery take?',
                  a: 'Standard delivery takes 3-5 business days across India. Express delivery options are available for select locations.',
                },
                {
                  q: 'Can I change my delivery address?',
                  a: 'Yes, you can request an address change via WhatsApp before the order is shipped. Once shipped, changes may not be possible.',
                },
                {
                  q: 'What if my order is delayed?',
                  a: 'If your order is delayed beyond the estimated delivery date, please contact us on WhatsApp and we\'ll assist you immediately.',
                },
              ].map((faq, index) => (
                <div key={index} className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-medium text-foreground mb-2">{faq.q}</h3>
                  <p className="text-sm text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
