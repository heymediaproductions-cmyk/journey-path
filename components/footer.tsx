import Link from "next/link"
import { Facebook, Instagram, MessageCircle, MapPin, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#1e1b4b] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-lg font-bold font-serif mb-4">Journey {"&"} Path</h3>
            <div className="flex items-start gap-2 mb-3">
              <MapPin className="w-4 h-4 mt-1 text-[#818cf8] shrink-0" />
              <p className="text-sm text-[#c7d2fe] leading-relaxed">
                Basement No.10, Doshi Gardens Block-D, Arcot Rd, Bharani Colony, Vadapalani, Chennai, Tamil Nadu - 600093
              </p>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <Phone className="w-4 h-4 text-[#818cf8] shrink-0" />
              <a href="tel:8525809825" className="text-sm text-[#c7d2fe] hover:text-white transition-colors">8525809825</a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#818cf8] shrink-0" />
              <a href="mailto:raffiqbusiness@gmail.com" className="text-sm text-[#c7d2fe] hover:text-white transition-colors">raffiqbusiness@gmail.com</a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Social Links</h3>
            <div className="space-y-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-[#c7d2fe] hover:text-white transition-colors">
                <Instagram className="w-4 h-4" /> Instagram
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-[#c7d2fe] hover:text-white transition-colors">
                <Facebook className="w-4 h-4" /> Facebook
              </a>
              <a href="https://wa.me/8525809825" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-[#c7d2fe] hover:text-white transition-colors">
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <div className="space-y-3">
              <Link href="/" className="block text-sm text-[#c7d2fe] hover:text-white transition-colors">Home</Link>
              <Link href="/top-destinations" className="block text-sm text-[#c7d2fe] hover:text-white transition-colors">Tour Packages</Link>
              <Link href="/top-destinations" className="block text-sm text-[#c7d2fe] hover:text-white transition-colors">Top Destination</Link>
              <Link href="/services" className="block text-sm text-[#c7d2fe] hover:text-white transition-colors">Services</Link>
              <Link href="/contact" className="block text-sm text-[#c7d2fe] hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#312e81] text-center">
          <p className="text-sm text-[#a5b4fc]">
            {"© 2025 Journey & Path. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  )
}
