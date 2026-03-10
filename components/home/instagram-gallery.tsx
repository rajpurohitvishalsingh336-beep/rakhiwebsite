import Image from 'next/image'
import { Instagram } from 'lucide-react'
import { Button } from '@/components/ui/button'

const instagramPosts = [
  { id: 1, image: '/images/instagram-1.jpg' },
  { id: 2, image: '/images/instagram-2.jpg' },
  { id: 3, image: '/images/instagram-3.jpg' },
  { id: 4, image: '/images/instagram-4.jpg' },
  { id: 5, image: '/images/instagram-5.jpg' },
  { id: 6, image: '/images/instagram-6.jpg' },
]

export function InstagramGallery() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 text-primary font-medium tracking-wider uppercase mb-2">
            <Instagram className="h-5 w-5" />
            <span>@vishalfestivehub</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Follow Us on Instagram
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get inspired by our latest designs, festive ideas, and behind-the-scenes moments.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com/vishalfestivehub"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-xl overflow-hidden"
            >
              <Image
                src={post.image}
                alt="Instagram post"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-colors duration-300 flex items-center justify-center">
                <Instagram className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-8">
          <a
            href="https://instagram.com/vishalfestivehub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="group">
              <Instagram className="h-4 w-4 mr-2" />
              Follow @vishalfestivehub
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
