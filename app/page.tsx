import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Products } from "@/components/products"
import { HowItWorks } from "@/components/how-it-works"
import { WhyTatsu } from "@/components/why-tatsu"
import { ForWho } from "@/components/for-who"
import { Gallery } from "@/components/gallery"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Products />
      <HowItWorks />
      <WhyTatsu />
      <ForWho />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  )
}
