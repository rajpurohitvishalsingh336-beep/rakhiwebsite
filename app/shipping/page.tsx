import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Truck, Clock, MapPin, Package, Shield, Gift } from "lucide-react"

const shippingFeatures = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Enjoy free shipping on all orders above Rs. 499 across India."
  },
  {
    icon: Clock,
    title: "Fast Delivery",
    description: "Standard delivery in 3-5 business days. Express options available."
  },
  {
    icon: MapPin,
    title: "Pan India Coverage",
    description: "We deliver to all major cities and towns across India."
  },
  {
    icon: Package,
    title: "Secure Packaging",
    description: "Products are carefully packed to ensure safe delivery."
  },
  {
    icon: Shield,
    title: "Order Tracking",
    description: "Track your order status in real-time via WhatsApp updates."
  },
  {
    icon: Gift,
    title: "Gift Wrapping",
    description: "Complimentary gift wrapping available for all orders."
  }
]

const deliveryTimes = [
  { region: "Metro Cities", time: "2-3 business days", cities: "Mumbai, Delhi, Bangalore, Chennai, Kolkata, Hyderabad" },
  { region: "Tier 2 Cities", time: "3-4 business days", cities: "Pune, Ahmedabad, Jaipur, Lucknow, Chandigarh, Indore" },
  { region: "Other Locations", time: "4-6 business days", cities: "All other serviceable pin codes" },
]

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Shipping & Delivery
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Fast, reliable delivery to bring festive joy to your doorstep.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {shippingFeatures.map((feature, index) => (
              <div 
                key={index}
                className="p-6 bg-card rounded-xl border border-border hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Times */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12">
            Estimated Delivery Times
          </h2>
          
          <div className="space-y-4">
            {deliveryTimes.map((item, index) => (
              <div 
                key={index}
                className="p-6 bg-card rounded-xl border border-border"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">{item.region}</h3>
                    <p className="text-muted-foreground text-sm mt-1">{item.cities}</p>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
                    <Clock className="h-4 w-4 text-primary" />
                    <span className="text-primary font-medium">{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-muted-foreground text-sm mt-8">
            * Delivery times may vary during festive seasons and peak periods.
          </p>
        </div>
      </section>

      {/* Shipping Charges */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12">
            Shipping Charges
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 bg-primary/5 rounded-2xl border border-primary/10 text-center">
              <div className="text-4xl font-bold text-primary mb-2">FREE</div>
              <p className="text-foreground font-medium mb-2">Orders above Rs. 499</p>
              <p className="text-muted-foreground text-sm">Applicable across all locations in India</p>
            </div>
            <div className="p-8 bg-card rounded-2xl border border-border text-center">
              <div className="text-4xl font-bold text-foreground mb-2">Rs. 49</div>
              <p className="text-foreground font-medium mb-2">Orders below Rs. 499</p>
              <p className="text-muted-foreground text-sm">Flat rate shipping charge</p>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notes */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12">
            Important Information
          </h2>

          <div className="prose prose-neutral max-w-none">
            <div className="space-y-6 text-muted-foreground">
              <div className="p-6 bg-card rounded-xl border border-border">
                <h3 className="font-semibold text-foreground mb-2">Order Processing</h3>
                <p className="text-sm">Orders are processed within 24 hours of confirmation. You will receive a WhatsApp message with tracking details once your order is dispatched.</p>
              </div>
              
              <div className="p-6 bg-card rounded-xl border border-border">
                <h3 className="font-semibold text-foreground mb-2">Delivery Attempts</h3>
                <p className="text-sm">Our delivery partner will make up to 3 delivery attempts. If delivery fails, the order will be returned to us and you'll be contacted for re-dispatch.</p>
              </div>
              
              <div className="p-6 bg-card rounded-xl border border-border">
                <h3 className="font-semibold text-foreground mb-2">Undeliverable Locations</h3>
                <p className="text-sm">Some remote areas may have limited delivery options. We'll contact you if your location is not serviceable and offer alternative solutions.</p>
              </div>
              
              <div className="p-6 bg-card rounded-xl border border-border">
                <h3 className="font-semibold text-foreground mb-2">Festive Season Advisory</h3>
                <p className="text-sm">During peak festive seasons (especially Raksha Bandhan and Diwali), we recommend placing orders at least 7-10 days in advance to ensure timely delivery.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
