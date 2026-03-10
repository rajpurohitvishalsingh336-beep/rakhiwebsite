import Image from 'next/image'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Button } from '@/components/ui/button'
import {
  ChevronRight,
  Heart,
  Award,
  Users,
  Package,
  ArrowRight,
  Star,
} from 'lucide-react'

const stats = [
  { value: '10,000+', label: 'Happy Customers', icon: Users },
  { value: '500+', label: 'Products', icon: Package },
  { value: '4.9/5', label: 'Average Rating', icon: Star },
  { value: '5+', label: 'Years Experience', icon: Award },
]

const values = [
  {
    title: 'Quality First',
    description: 'We carefully curate every product to ensure the highest quality standards for our customers.',
    icon: Award,
  },
  {
    title: 'Customer Love',
    description: 'Your satisfaction is our priority. We go above and beyond to make your experience special.',
    icon: Heart,
  },
  {
    title: 'Tradition & Innovation',
    description: 'We blend traditional craftsmanship with modern designs to create unique festive products.',
    icon: Star,
  },
]

const team = [
  {
    name: 'Vishal Kumar',
    role: 'Founder & CEO',
    image: '/images/team-1.jpg',
    description: 'Passionate about bringing joy to families through festive celebrations.',
  },
  {
    name: 'Priya Sharma',
    role: 'Creative Director',
    image: '/images/team-2.jpg',
    description: 'Curates our beautiful collection with an eye for design and tradition.',
  },
  {
    name: 'Rahul Verma',
    role: 'Operations Head',
    image: '/images/team-3.jpg',
    description: 'Ensures every order reaches you on time with perfect packaging.',
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Breadcrumbs */}
      <div className="pt-[130px] bg-muted">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">About Us</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary font-medium uppercase tracking-wider mb-4">
                Our Story
              </p>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
                Celebrating Traditions, Creating Memories
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Vishal Festive Hub was born from a simple idea: to make festive shopping 
                joyful and accessible for everyone. What started as a small family venture 
                has grown into a beloved destination for premium Rakhi, festive gifts, and 
                quality stationery.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We believe that every festival is an opportunity to strengthen bonds and 
                create lasting memories. Our carefully curated collection helps you express 
                your love and make every celebration special.
              </p>
              <Link href="/shop">
                <Button size="lg" className="group">
                  Explore Our Collection
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <Image
                  src="/images/about-hero.jpg"
                  alt="Vishal Festive Hub Store"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-lg">
                <p className="text-3xl font-bold">5+</p>
                <p className="text-sm opacity-90">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center text-primary-foreground">
                <stat.icon className="h-8 w-8 mx-auto mb-3 opacity-80" />
                <p className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</p>
                <p className="opacity-80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary font-medium uppercase tracking-wider mb-2">
              What We Stand For
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              Our Values
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-card border border-border rounded-xl p-8 text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-xl text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary font-medium uppercase tracking-wider mb-2">
              The People Behind
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A passionate team dedicated to bringing you the best festive products and experience.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="aspect-square relative">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-semibold text-lg text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-primary text-sm mb-2">{member.role}</p>
                  <p className="text-muted-foreground text-sm">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              To make every Indian festival celebration special by providing premium quality 
              products, exceptional service, and a seamless shopping experience that brings 
              families closer together.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="group">
                Get in Touch
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
