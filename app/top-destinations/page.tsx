import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { destinations } from "@/lib/destinations-data"
import { ArrowRight } from "lucide-react"

export default function TopDestinationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-[#faf5ff] to-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="inline-block px-4 py-1.5 bg-[#7c3aed]/10 text-[#7c3aed] text-xs font-semibold rounded-full mb-4">
            Featured International
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground text-balance">
            Explore the World
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed">
            Discover breathtaking international destinations with our carefully curated travel experiences
          </p>
        </div>
      </section>

      {/* Destination Grid */}
      <section className="pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {destinations.map((dest) => (
              <Link
                key={dest.slug}
                href={`/top-destinations/${dest.slug}`}
                className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium text-foreground">
                    {dest.duration}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-foreground text-sm line-clamp-1">{dest.name}</h3>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-[#7c3aed] font-bold text-sm">{dest.price}</p>
                    <span className="w-7 h-7 rounded-full bg-[#7c3aed]/10 flex items-center justify-center group-hover:bg-[#7c3aed] transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 text-[#7c3aed] group-hover:text-white transition-colors" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
