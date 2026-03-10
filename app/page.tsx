import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { HeroSection } from "@/components/home/hero-section"
import { TrustBadges } from "@/components/home/trust-badges"
import { FeaturedCollection } from "@/components/home/featured-collection"
import { CategoryShowcase } from "@/components/home/category-showcase"
import { BestSellers } from "@/components/home/best-sellers"
import { Testimonials } from "@/components/home/testimonials"
import { InstagramGallery } from "@/components/home/instagram-gallery"
import { Newsletter } from "@/components/home/newsletter"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <TrustBadges />
        <FeaturedCollection />
        <CategoryShowcase />
        <BestSellers />
        <Testimonials />
        <InstagramGallery />
        <Newsletter />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
