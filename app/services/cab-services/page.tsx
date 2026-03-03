"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { CheckCircle2, XCircle, ChevronRight, Clock, Users as UsersIcon, IndianRupee } from "lucide-react"

export default function CabServicesPage() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = `Hello, I am interested in Cab Services.
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Message: ${formData.message}`
    window.open(`https://wa.me/8525809825?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer")
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: "", phone: "", email: "", message: "" })
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px]">
        <Image src="/destinations/cab-service.jpg" alt="Cab Services" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          <nav className="text-sm text-white/70 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3 h-3 inline mx-1" />
            <Link href="/services" className="hover:text-white">Services</Link>
            <ChevronRight className="w-3 h-3 inline mx-1" />
            <span className="text-white">Cab Services</span>
          </nav>
          <span className="px-4 py-1 bg-[#2563eb]/80 text-white text-xs font-medium rounded-full mb-4">Premium Travel Service</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">Cab Services</h1>
          <p className="text-white/80 mt-3 max-w-xl">Reliable rides, comfortable journeys</p>
          <div className="flex flex-wrap gap-3 mt-6 justify-center">
            <span className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-sm">
              <IndianRupee className="w-4 h-4" /> {"Starting From ₹1,499"}
            </span>
            <span className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-sm">
              <Clock className="w-4 h-4" /> Duration Custom
            </span>
            <span className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-sm">
              <UsersIcon className="w-4 h-4" /> Individual / Group
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Overview</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our cab services provide reliable, comfortable, and affordable transportation for all your travel needs. Whether it{"'"}s a local trip, airport transfer, or outstation journey, we have you covered with professional drivers and well-maintained vehicles.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Key Benefits</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "24/7 cab availability",
                  "Local, airport, and outstation travel",
                  "Professional and verified drivers",
                  "Multiple vehicle categories",
                  "Transparent and affordable pricing",
                  "Comfortable and safe rides",
                ].map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3 p-4 rounded-xl bg-[#eff6ff] border border-[#bfdbfe]">
                    <CheckCircle2 className="w-5 h-5 text-[#2563eb] shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">{"What's Included"}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-[#22c55e]">Included</h3>
                  {["Driver charges", "Fuel cost", "Vehicle maintenance"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-[#22c55e]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-[#ef4444]">Not Included</h3>
                  {["Toll charges", "Parking fees", "State entry taxes"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm">
                      <XCircle className="w-4 h-4 text-[#ef4444]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Pricing Details</h2>
              <p className="text-muted-foreground leading-relaxed">
                {"Our cab services start from ₹1,499 depending on the type of vehicle and distance. We offer transparent pricing with no hidden charges. Contact us for a customized quote based on your travel requirements."}
              </p>
            </div>

            <div className="bg-[#f8fafc] rounded-2xl p-6 space-y-3">
              <h3 className="font-semibold text-lg">Need Immediate Help?</h3>
              <p className="text-sm text-muted-foreground"><strong>Call Us:</strong> <a href="tel:8525809825" className="text-[#2563eb]">8525809825</a></p>
              <p className="text-sm text-muted-foreground"><strong>Email:</strong> <a href="mailto:raffiqbusiness@gmail.com" className="text-[#2563eb]">raffiqbusiness@gmail.com</a></p>
              <p className="text-sm text-muted-foreground"><strong>Visit Us:</strong> Basement No.10, Doshi Gardens Block-D, Arcot Rd, Bharani Colony, Vadapalani, Chennai, Tamil Nadu - 600093</p>
            </div>
          </div>

          <div>
            <div className="rounded-2xl overflow-hidden shadow-xl border border-border/50 bg-white sticky top-20">
              <div className="bg-gradient-to-r from-[#2563eb] to-[#3b82f6] px-6 py-5 text-white">
                <h3 className="text-lg font-bold">Enquire Now</h3>
              </div>
              {submitted ? (
                <div className="px-6 py-12 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#22c55e] mx-auto mb-3" />
                  <p className="text-lg font-semibold">Thank you!</p>
                  <p className="text-sm text-muted-foreground mt-1">We will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
                  <Input required placeholder="Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="rounded-xl" />
                  <Input required type="tel" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="rounded-xl" />
                  <Input required type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="rounded-xl" />
                  <Textarea placeholder="Message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={3} className="rounded-xl" />
                  <Button type="submit" className="w-full bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white rounded-xl">
                    {"Send Enquiry →"}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
