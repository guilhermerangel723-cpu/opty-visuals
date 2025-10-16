import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Gallery } from "@/components/gallery"
import { Testimonials } from "@/components/testimonials"
import { Plans } from "@/components/plans"
import { Portfolio } from "@/components/portfolio"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Features />
      <Gallery />
      <Testimonials />
      <Plans />
      <Portfolio />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}
