import Image from 'next/image'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Badge } from '@/components/ui/badge'
import { ChevronRight, Calendar, User, ArrowRight } from 'lucide-react'

const blogPosts = [
  {
    id: 'raksha-bandhan-traditions',
    title: 'The Beautiful Traditions of Raksha Bandhan',
    excerpt: 'Discover the rich history and meaningful traditions behind one of India\'s most cherished festivals celebrating the bond between siblings.',
    image: '/images/blog-1.jpg',
    category: 'Festivals',
    author: 'Priya Sharma',
    date: '2026-03-05',
    readTime: '5 min read',
  },
  {
    id: 'perfect-rakhi-guide',
    title: 'How to Choose the Perfect Rakhi for Your Brother',
    excerpt: 'A comprehensive guide to selecting the ideal Rakhi that matches your brother\'s personality and style.',
    image: '/images/blog-2.jpg',
    category: 'Guide',
    author: 'Anjali Patel',
    date: '2026-03-02',
    readTime: '4 min read',
  },
  {
    id: 'diy-gift-ideas',
    title: 'DIY Gift Ideas for Raksha Bandhan',
    excerpt: 'Creative and heartfelt DIY gift ideas that will make this Raksha Bandhan extra special for your loved ones.',
    image: '/images/blog-3.jpg',
    category: 'DIY',
    author: 'Vikram Singh',
    date: '2026-02-28',
    readTime: '6 min read',
  },
  {
    id: 'festive-home-decor',
    title: 'Festive Home Decor Ideas for Indian Celebrations',
    excerpt: 'Transform your home into a festive paradise with these elegant decoration ideas perfect for any Indian festival.',
    image: '/images/blog-4.jpg',
    category: 'Decor',
    author: 'Meera Gupta',
    date: '2026-02-25',
    readTime: '5 min read',
  },
  {
    id: 'rakhi-making-tutorial',
    title: 'Step-by-Step Rakhi Making Tutorial',
    excerpt: 'Learn how to create beautiful handmade Rakhis with this easy-to-follow tutorial using simple materials.',
    image: '/images/blog-5.jpg',
    category: 'DIY',
    author: 'Priya Sharma',
    date: '2026-02-20',
    readTime: '8 min read',
  },
  {
    id: 'significance-of-festivals',
    title: 'The Significance of Indian Festivals in Modern Times',
    excerpt: 'Exploring how traditional Indian festivals continue to bring families together in our fast-paced modern world.',
    image: '/images/blog-6.jpg',
    category: 'Culture',
    author: 'Rahul Verma',
    date: '2026-02-15',
    readTime: '7 min read',
  },
]

export default function BlogPage() {
  const featuredPost = blogPosts[0]
  const otherPosts = blogPosts.slice(1)

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Breadcrumbs */}
      <div className="pt-[130px] bg-muted">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Blog</span>
          </nav>
        </div>
      </div>

      {/* Header */}
      <section className="py-12 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Blog
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore festive stories, gift guides, DIY ideas, and cultural insights to make your celebrations memorable.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Link href={`/blog/${featuredPost.id}`} className="group block">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <Badge className="absolute top-4 left-4">{featuredPost.category}</Badge>
              </div>
              <div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(featuredPost.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {featuredPost.author}
                  </span>
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {featuredPost.excerpt}
                </p>
                <span className="inline-flex items-center text-primary font-medium group-hover:gap-3 gap-2 transition-all">
                  Read More
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-12 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-8">
            Latest Articles
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.id}`}
                className="group bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg transition-shadow"
              >
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <Badge className="absolute top-4 left-4">{post.category}</Badge>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
            Stay Updated
          </h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Subscribe to our newsletter for the latest blog posts, festive tips, and exclusive offers.
          </p>
          <Link href="/#newsletter">
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Subscribe Now
            </button>
          </Link>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
