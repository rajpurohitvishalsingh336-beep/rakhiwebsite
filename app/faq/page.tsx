import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { MessageCircle } from "lucide-react"
import Link from "next/link"

const faqs = [
  {
    category: "Orders & Shipping",
    questions: [
      {
        question: "How do I place an order?",
        answer: "You can place an order by adding products to your cart and then clicking the 'Order via WhatsApp' button. This will open WhatsApp with your order details pre-filled. Simply send the message to complete your order. Our team will confirm your order and share payment details."
      },
      {
        question: "What are the shipping charges?",
        answer: "We offer free shipping on orders above Rs. 499. For orders below Rs. 499, a nominal shipping charge of Rs. 49 applies. Express delivery options are available at additional cost."
      },
      {
        question: "How long does delivery take?",
        answer: "Standard delivery takes 3-5 business days for most locations. Metro cities usually receive orders within 2-3 days. During festive seasons, delivery may take 1-2 additional days due to high volume."
      },
      {
        question: "Do you deliver internationally?",
        answer: "Currently, we deliver across India only. We're working on expanding our international shipping. For international orders, please contact us via WhatsApp to discuss options."
      }
    ]
  },
  {
    category: "Products & Quality",
    questions: [
      {
        question: "Are all products handmade?",
        answer: "Many of our Rakhis and gift items are handcrafted by skilled artisans. Each product description mentions whether it's handmade or machine-made. We ensure quality standards for all products."
      },
      {
        question: "Can I customize my order?",
        answer: "Yes! We offer customization for many products including gift hampers, Rakhi sets, and stationery items. Contact us via WhatsApp with your requirements and we'll create something special for you."
      },
      {
        question: "What is your return policy?",
        answer: "We accept returns within 7 days of delivery for unused products in original packaging. Customized items and food products (dry fruits, chocolates) cannot be returned. Contact us on WhatsApp to initiate a return."
      }
    ]
  },
  {
    category: "Payments",
    questions: [
      {
        question: "What payment methods do you accept?",
        answer: "We accept UPI (GPay, PhonePe, Paytm), bank transfers, and cash on delivery (COD) for select locations. Payment details are shared after order confirmation via WhatsApp."
      },
      {
        question: "Is COD available?",
        answer: "Cash on Delivery is available for orders below Rs. 2000 in select cities. COD availability will be confirmed when you place your order via WhatsApp."
      },
      {
        question: "Are there any additional charges?",
        answer: "The prices displayed include all taxes. There are no hidden charges except shipping (if applicable). Gift wrapping is complimentary for all orders."
      }
    ]
  },
  {
    category: "Rakhi Specific",
    questions: [
      {
        question: "When should I order for Raksha Bandhan?",
        answer: "We recommend ordering at least 7-10 days before Raksha Bandhan to ensure timely delivery. During peak season, orders placed late may experience delays."
      },
      {
        question: "Do Rakhis come with Roli Chawal?",
        answer: "Yes! All individual Rakhis and Rakhi sets come with a complimentary Roli Chawal packet for the traditional ceremony."
      },
      {
        question: "Can I send Rakhi directly to my brother?",
        answer: "Absolutely! You can provide your brother's address during order placement, and we'll deliver directly to them. You can also include a personalized message with your order."
      }
    ]
  }
]

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Find answers to common questions about orders, shipping, products, and more.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl">
          {faqs.map((section, index) => (
            <div key={index} className="mb-12">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                {section.category}
              </h2>
              <Accordion type="single" collapsible className="space-y-4">
                {section.questions.map((faq, faqIndex) => (
                  <AccordionItem 
                    key={faqIndex} 
                    value={`${index}-${faqIndex}`}
                    className="border border-border rounded-lg px-6 bg-card"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}

          {/* Contact CTA */}
          <div className="mt-16 text-center p-8 bg-primary/5 rounded-2xl border border-primary/10">
            <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
              Still have questions?
            </h3>
            <p className="text-muted-foreground mb-6">
              Our team is here to help! Reach out to us directly.
            </p>
            <Link
              href="https://wa.me/919876543210?text=Hi!%20I%20have%20a%20question%20about%20Vishal%20Festive%20Hub"
              target="_blank"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
