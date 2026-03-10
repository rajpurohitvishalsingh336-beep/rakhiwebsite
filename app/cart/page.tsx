"use client"

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { useCart } from '@/context/cart-context'
import { toast } from 'sonner'
import {
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  ArrowRight,
  MessageCircle,
  ChevronRight,
  Truck,
  Shield,
  Gift,
  CreditCard,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart()
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null)
  const [discount, setDiscount] = useState(0)
  const [showCheckout, setShowCheckout] = useState(false)
  
  // Customer details
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerAddress, setCustomerAddress] = useState('')
  const [customerCity, setCustomerCity] = useState('')
  const [customerPincode, setCustomerPincode] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [specialInstructions, setSpecialInstructions] = useState('')

  const subtotal = getCartTotal()
  const shipping = subtotal >= 499 ? 0 : 49
  const total = subtotal + shipping - discount

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'FESTIVE20' && subtotal >= 999) {
      const discountAmount = Math.round(subtotal * 0.2)
      setDiscount(discountAmount)
      setAppliedCoupon('FESTIVE20')
      toast.success(`Coupon applied! You save Rs. ${discountAmount}`)
    } else if (couponCode.toUpperCase() === 'FIRST10') {
      const discountAmount = Math.round(subtotal * 0.1)
      setDiscount(discountAmount)
      setAppliedCoupon('FIRST10')
      toast.success(`Coupon applied! You save Rs. ${discountAmount}`)
    } else {
      toast.error('Invalid coupon code or minimum order not met')
    }
    setCouponCode('')
  }

  const handleRemoveCoupon = () => {
    setDiscount(0)
    setAppliedCoupon(null)
    toast.info('Coupon removed')
  }

  const handleWhatsAppOrder = () => {
    if (!customerName || !customerPhone || !customerAddress || !customerCity || !customerPincode) {
      toast.error('Please fill in all required fields')
      return
    }

    // Build WhatsApp message
    let message = `*NEW ORDER - Vishal Festive Hub*\n\n`
    message += `*Customer Details:*\n`
    message += `Name: ${customerName}\n`
    message += `Phone: ${customerPhone}\n`
    message += `Address: ${customerAddress}\n`
    message += `City: ${customerCity}\n`
    message += `Pincode: ${customerPincode}\n\n`
    
    message += `*Order Items:*\n`
    items.forEach((item, index) => {
      message += `${index + 1}. ${item.name}\n`
      message += `   Qty: ${item.quantity} x Rs. ${item.price} = Rs. ${item.quantity * item.price}\n`
    })
    
    message += `\n*Order Summary:*\n`
    message += `Subtotal: Rs. ${subtotal}\n`
    if (discount > 0) {
      message += `Discount (${appliedCoupon}): -Rs. ${discount}\n`
    }
    message += `Shipping: ${shipping === 0 ? 'FREE' : `Rs. ${shipping}`}\n`
    message += `*Total: Rs. ${total}*\n\n`
    
    message += `*Payment Method:* ${paymentMethod === 'cod' ? 'Cash on Delivery' : 'UPI Payment'}\n`
    
    if (paymentMethod === 'upi') {
      message += `\n(Please send payment to: 9876543210 via PhonePe/Google Pay)\n`
    }
    
    if (specialInstructions) {
      message += `\n*Special Instructions:*\n${specialInstructions}\n`
    }
    
    message += `\n---\nThank you for shopping with Vishal Festive Hub!`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/919876543210?text=${encodedMessage}`, '_blank')
    
    toast.success('Order message created! Please send it via WhatsApp.')
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        
        <div className="pt-[140px] pb-24">
          <div className="container mx-auto px-4 text-center">
            <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Your Cart is Empty
            </h1>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Looks like you haven&apos;t added any items to your cart yet. 
              Start shopping to fill it up with amazing festive products!
            </p>
            <Link href="/shop">
              <Button size="lg" className="group">
                Start Shopping
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>

        <Footer />
        <WhatsAppButton />
      </main>
    )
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
            <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Cart</span>
          </nav>
        </div>
      </div>

      {/* Cart Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-8">
            Shopping Cart ({items.length} items)
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-card border border-border rounded-xl p-4 flex gap-4"
                >
                  {/* Image */}
                  <Link href={`/product/${item.id}`} className="shrink-0">
                    <div className="w-24 h-24 md:w-32 md:h-32 relative rounded-lg overflow-hidden bg-muted">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </Link>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <Link href={`/product/${item.id}`}>
                      <h3 className="font-medium text-foreground hover:text-primary transition-colors line-clamp-2">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-muted-foreground mt-1">
                      {item.category}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="font-semibold text-primary">
                        Rs. {item.price.toLocaleString('en-IN')}
                      </span>
                      {item.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          Rs. {item.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    {/* Quantity & Actions - Mobile */}
                    <div className="flex items-center justify-between mt-4 md:hidden">
                      <div className="flex items-center border rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-10 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => {
                          removeFromCart(item.id)
                          toast.info('Item removed from cart')
                        }}
                        className="text-destructive hover:text-destructive/80 transition-colors"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  {/* Quantity & Actions - Desktop */}
                  <div className="hidden md:flex flex-col items-end justify-between">
                    <button
                      onClick={() => {
                        removeFromCart(item.id)
                        toast.info('Item removed from cart')
                      }}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                    
                    <div className="flex items-center border rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-12 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <span className="font-semibold text-foreground">
                      Rs. {(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              ))}

              {/* Continue Shopping */}
              <div className="flex items-center justify-between pt-4">
                <Link href="/shop">
                  <Button variant="outline">
                    <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
                    Continue Shopping
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={() => {
                    clearCart()
                    toast.info('Cart cleared')
                  }}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear Cart
                </Button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-xl p-6 sticky top-[140px]">
                <h2 className="font-semibold text-lg text-foreground mb-6">Order Summary</h2>

                {/* Coupon */}
                {!appliedCoupon ? (
                  <div className="flex gap-2 mb-6">
                    <Input
                      placeholder="Enter coupon code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <Button variant="outline" onClick={handleApplyCoupon}>
                      Apply
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between bg-green-50 text-green-700 px-4 py-2 rounded-lg mb-6">
                    <span className="flex items-center gap-2">
                      <Gift className="h-4 w-4" />
                      {appliedCoupon} applied
                    </span>
                    <button onClick={handleRemoveCoupon} className="hover:underline text-sm">
                      Remove
                    </button>
                  </div>
                )}

                <p className="text-xs text-muted-foreground mb-6">
                  Try: FESTIVE20 (20% off on Rs. 999+) or FIRST10 (10% off)
                </p>

                {/* Totals */}
                <div className="space-y-3 border-t border-border pt-4">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>Rs. {subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-Rs. {discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `Rs. ${shipping}`}</span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-primary">
                      Add Rs. {499 - subtotal} more for free shipping!
                    </p>
                  )}
                  <div className="flex justify-between text-lg font-semibold text-foreground pt-3 border-t border-border">
                    <span>Total</span>
                    <span>Rs. {total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                {!showCheckout ? (
                  <Button
                    size="lg"
                    className="w-full mt-6"
                    onClick={() => setShowCheckout(true)}
                  >
                    Proceed to Checkout
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <div className="mt-6 space-y-4">
                    <h3 className="font-semibold">Delivery Details</h3>
                    
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Enter your name"
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="Enter phone number"
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="address">Address *</Label>
                      <Textarea
                        id="address"
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        placeholder="House no, Street, Landmark"
                        className="mt-1"
                        rows={2}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          value={customerCity}
                          onChange={(e) => setCustomerCity(e.target.value)}
                          placeholder="City"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="pincode">Pincode *</Label>
                        <Input
                          id="pincode"
                          value={customerPincode}
                          onChange={(e) => setCustomerPincode(e.target.value)}
                          placeholder="Pincode"
                          className="mt-1"
                        />
                      </div>
                    </div>

                    <div>
                      <Label>Payment Method *</Label>
                      <RadioGroup
                        value={paymentMethod}
                        onValueChange={setPaymentMethod}
                        className="mt-2 space-y-2"
                      >
                        <div className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-muted">
                          <RadioGroupItem value="cod" id="cod" />
                          <Label htmlFor="cod" className="cursor-pointer flex items-center gap-2 flex-1">
                            <Truck className="h-4 w-4" />
                            Cash on Delivery
                          </Label>
                        </div>
                        <div className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-muted">
                          <RadioGroupItem value="upi" id="upi" />
                          <Label htmlFor="upi" className="cursor-pointer flex items-center gap-2 flex-1">
                            <CreditCard className="h-4 w-4" />
                            UPI (PhonePe/GPay)
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {paymentMethod === 'upi' && (
                      <div className="bg-muted p-4 rounded-lg text-sm">
                        <p className="font-medium mb-2">UPI Payment Instructions:</p>
                        <p className="text-muted-foreground">
                          Send payment to: <strong>9876543210</strong> via PhonePe or Google Pay.
                          Share the screenshot on WhatsApp after placing the order.
                        </p>
                      </div>
                    )}

                    <div>
                      <Label htmlFor="instructions">Special Instructions (Optional)</Label>
                      <Textarea
                        id="instructions"
                        value={specialInstructions}
                        onChange={(e) => setSpecialInstructions(e.target.value)}
                        placeholder="Gift wrapping, delivery timing, etc."
                        className="mt-1"
                        rows={2}
                      />
                    </div>

                    <Button
                      size="lg"
                      className="w-full bg-green-600 hover:bg-green-700"
                      onClick={handleWhatsAppOrder}
                    >
                      <MessageCircle className="h-5 w-5 mr-2 fill-current" />
                      Order on WhatsApp
                    </Button>

                    <Button
                      variant="ghost"
                      className="w-full"
                      onClick={() => setShowCheckout(false)}
                    >
                      Back to Cart
                    </Button>
                  </div>
                )}

                {/* Trust Badges */}
                <div className="flex items-center justify-center gap-4 mt-6 pt-6 border-t border-border text-muted-foreground text-sm">
                  <div className="flex items-center gap-1">
                    <Shield className="h-4 w-4" />
                    <span>Secure</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Truck className="h-4 w-4" />
                    <span>Fast Delivery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
