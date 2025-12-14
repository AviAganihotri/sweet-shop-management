import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Candy, ShoppingCart, Star, Shield } from "lucide-react"
import { Navbar } from "@/components/navbar"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10" />
        <div className="container mx-auto px-4 py-24 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
              Sweeten Your Day with{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Premium Treats
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
              Discover our delightful collection of handcrafted sweets, candies, and confections. From classic favorites
              to exotic flavors, we have something for every sweet tooth.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" className="gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Start Shopping
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline">
                  Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl border">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Candy className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-muted-foreground leading-relaxed">
                Handpicked sweets from the finest confectioners around the world
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl border">
              <div className="h-16 w-16 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                <Star className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Wide Selection</h3>
              <p className="text-muted-foreground leading-relaxed">
                Browse through hundreds of varieties categorized for easy discovery
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl border">
              <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <Shield className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Shopping</h3>
              <p className="text-muted-foreground leading-relaxed">
                Shop with confidence using our secure authentication system
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-12 border">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Ready to Explore Our Sweet Collection?</h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">
              Create an account today and start browsing our delicious selection of treats
            </p>
            <Link href="/register">
              <Button size="lg" className="gap-2">
                Get Started Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
