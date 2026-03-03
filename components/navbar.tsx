"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, ChevronDown } from "lucide-react"

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-[#1e40af] font-serif">Journey</span>
            <span className="text-xl font-bold text-[#3b82f6]">{"&"}</span>
            <span className="text-xl font-bold text-[#1e40af] font-serif">Path</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-foreground hover:text-[#2563eb] transition-colors">
              Home
            </Link>
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-[#2563eb] transition-colors">
                Tour Packages <ChevronDown className="w-3 h-3" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-border/50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link href="/services/umrah-packages" className="block px-4 py-2.5 text-sm text-foreground hover:bg-[#eff6ff] hover:text-[#2563eb] rounded-t-xl transition-colors">
                  Umrah Packages
                </Link>
                <Link href="/services/cab-services" className="block px-4 py-2.5 text-sm text-foreground hover:bg-[#eff6ff] hover:text-[#2563eb] rounded-b-xl transition-colors">
                  Cab Services
                </Link>
              </div>
            </div>
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-[#2563eb] transition-colors">
                Top Destinations <ChevronDown className="w-3 h-3" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-border/50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link href="/top-destinations" className="block px-4 py-2.5 text-sm text-foreground hover:bg-[#eff6ff] hover:text-[#2563eb] rounded-t-xl transition-colors">
                  All Destinations
                </Link>
                <Link href="/top-destinations/hong-kong-macau-shenzhen" className="block px-4 py-2.5 text-sm text-foreground hover:bg-[#eff6ff] hover:text-[#2563eb] transition-colors">
                  Hong Kong, Macau, Shenzhen
                </Link>
                <Link href="/top-destinations/singapore" className="block px-4 py-2.5 text-sm text-foreground hover:bg-[#eff6ff] hover:text-[#2563eb] transition-colors">
                  Singapore
                </Link>
                <Link href="/top-destinations/turkey" className="block px-4 py-2.5 text-sm text-foreground hover:bg-[#eff6ff] hover:text-[#2563eb] rounded-b-xl transition-colors">
                  Turkey
                </Link>
              </div>
            </div>
            <Link href="/services" className="text-sm font-medium text-foreground hover:text-[#2563eb] transition-colors">
              Services
            </Link>
            <Link href="/contact" className="text-sm font-medium text-foreground hover:text-[#2563eb] transition-colors">
              Contact
            </Link>
          </div>

          <div className="hidden md:block">
            <a
              href="https://wa.me/8525809825"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white text-sm font-medium rounded-full hover:from-[#1d4ed8] hover:to-[#2563eb] transition-all shadow-md hover:shadow-lg"
            >
              Enquire Now
              <span aria-hidden="true">{"→"}</span>
            </a>
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-accent transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border/50 bg-white">
          <div className="px-4 py-4 space-y-3">
            <Link href="/" className="block text-sm font-medium text-foreground hover:text-[#2563eb] py-2" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link href="/top-destinations" className="block text-sm font-medium text-foreground hover:text-[#2563eb] py-2" onClick={() => setMobileOpen(false)}>Top Destinations</Link>
            <Link href="/services/umrah-packages" className="block text-sm font-medium text-foreground hover:text-[#2563eb] py-2" onClick={() => setMobileOpen(false)}>Umrah Packages</Link>
            <Link href="/services/cab-services" className="block text-sm font-medium text-foreground hover:text-[#2563eb] py-2" onClick={() => setMobileOpen(false)}>Cab Services</Link>
            <Link href="/services" className="block text-sm font-medium text-foreground hover:text-[#2563eb] py-2" onClick={() => setMobileOpen(false)}>Services</Link>
            <Link href="/contact" className="block text-sm font-medium text-foreground hover:text-[#2563eb] py-2" onClick={() => setMobileOpen(false)}>Contact</Link>
            <a
              href="https://wa.me/8525809825"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center px-5 py-2.5 bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white text-sm font-medium rounded-full hover:from-[#1d4ed8] hover:to-[#2563eb] transition-all"
            >
              {"Enquire Now →"}
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
