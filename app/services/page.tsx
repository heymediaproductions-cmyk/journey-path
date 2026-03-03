"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Palmtree, Gem, UtensilsCrossed, Car, Heart, CheckCircle2 } from "lucide-react"

const vibeOptions = [
  "Romantic & Luxury",
  "Beach & Relaxation",
  "Adventure & Nature",
  "Cultural & City",
]

export default function ServicesPage() {
  const [showForm, setShowForm] = useState(false)
  const formRef = useRef<HTMLDivElement>(null)
  const [submitted, setSubmitted] = useState(false)

  const [formData, setFormData] = useState({
    coupleName: "",
    email: "",
    phone: "",
    weddingDate: "",
    duration: "",
    destination: "",
    budget: "",
    vibes: [] as string[],
    wishes: "",
  })

  const handleShowForm = () => {
    setShowForm(true)
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 100)
  }

  const toggleVibe = (vibe: string) => {
    setFormData((prev) => ({
      ...prev,
      vibes: prev.vibes.includes(vibe) ? prev.vibes.filter((v) => v !== vibe) : [...prev.vibes, vibe],
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.coupleName || !formData.email || !formData.phone) return

    const msg = `Hello, we are interested in a Honeymoon Package.
Couple Name: ${formData.coupleName}
Email: ${formData.email}
Phone: ${formData.phone}
Travel Date: ${formData.weddingDate}
Duration: ${formData.duration} nights
Preferred Destination: ${formData.destination}
Budget: ${formData.budget}
Selected Vibe: ${formData.vibes.join(", ")}
Special Wishes: ${formData.wishes}`

    window.open(`https://wa.me/8525809825?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer")
    toast.success("Thank you! Our honeymoon specialist will contact you shortly on WhatsApp.")
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ coupleName: "", email: "", phone: "", weddingDate: "", duration: "", destination: "", budget: "", vibes: [], wishes: "" })
    }, 4000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px]">
        <Image
          src="/destinations/honeymoon.jpg"
          alt="Honeymoon Escape"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="max-w-lg bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 md:p-10">
              <span className="px-3 py-1 bg-[#d97706]/20 text-[#fbbf24] text-xs font-semibold rounded-full uppercase tracking-wider">
                Curated Romantic Escapes
              </span>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-white mt-4 leading-tight">
                Escape to Your Private Paradise
              </h1>
              <p className="text-white/80 mt-3 text-sm leading-relaxed">
                Celebrate your new chapter with ultra-luxury stays, candle-lit dinners under the stars, and breathtaking exotic locations tailored just for you.
              </p>
              <div className="grid grid-cols-2 gap-3 mt-6">
                {[
                  { icon: <Gem className="w-4 h-4" />, label: "Luxury Resorts" },
                  { icon: <Palmtree className="w-4 h-4" />, label: "Exotic Islands" },
                  { icon: <UtensilsCrossed className="w-4 h-4" />, label: "Private Dining" },
                  { icon: <Car className="w-4 h-4" />, label: "VIP Transfers" },
                ].map((f) => (
                  <div key={f.label} className="flex items-center gap-2 text-white/90 text-sm">
                    {f.icon}
                    {f.label}
                  </div>
                ))}
              </div>
              <button
                onClick={handleShowForm}
                className="mt-8 px-8 py-3 bg-gradient-to-r from-[#d97706] to-[#f59e0b] text-white font-semibold rounded-full hover:from-[#b45309] hover:to-[#d97706] transition-all shadow-lg"
              >
                {"Plan Your Honeymoon →"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Honeymoon Enquiry Form */}
      {showForm && (
        <section ref={formRef} className="py-16 bg-[#fef7ed]">
          <div className="max-w-5xl mx-auto px-4">
            {submitted ? (
              <div className="text-center py-16">
                <CheckCircle2 className="w-16 h-16 text-[#22c55e] mx-auto mb-4" />
                <h2 className="text-2xl font-serif font-bold text-foreground">Thank you!</h2>
                <p className="text-muted-foreground mt-2">Our honeymoon specialist will contact you shortly.</p>
              </div>
            ) : (
              <>
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-serif font-bold text-foreground">Begin Your Forever Together</h2>
                  <p className="text-muted-foreground mt-2">
                    {"Tell us about your dream honeymoon. We'll craft every detail with love and care."}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Left */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                        Section 01 - The Happy Couple
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">{"Couple's Name *"}</label>
                          <Input required value={formData.coupleName} onChange={(e) => setFormData({ ...formData, coupleName: e.target.value })} placeholder="Your names" className="rounded-xl bg-white" />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">Email Address *</label>
                          <Input required type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="your@email.com" className="rounded-xl bg-white" />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">Contact Number *</label>
                          <Input required type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" className="rounded-xl bg-white" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                        Section 02 - Trip Details
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">Wedding / Travel Date</label>
                          <Input type="date" value={formData.weddingDate} onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })} className="rounded-xl bg-white" />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">Duration (nights)</label>
                          <Input type="number" min="1" value={formData.duration} onChange={(e) => setFormData({ ...formData, duration: e.target.value })} placeholder="7" className="rounded-xl bg-white" />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">Preferred Destination(s)</label>
                          <Input value={formData.destination} onChange={(e) => setFormData({ ...formData, destination: e.target.value })} placeholder="Maldives, Bali..." className="rounded-xl bg-white" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                        Section 03 - Estimated Budget
                      </h3>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">{"₹"}</span>
                        <Input
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          placeholder="2,00,000"
                          className="rounded-xl pl-7 bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                        Section 04 - Honeymoon Vibe
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {vibeOptions.map((vibe) => (
                          <button
                            key={vibe}
                            type="button"
                            onClick={() => toggleVibe(vibe)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                              formData.vibes.includes(vibe)
                                ? "bg-[#d97706] text-white border-[#d97706]"
                                : "bg-white text-foreground border-border hover:border-[#d97706] hover:text-[#d97706]"
                            }`}
                          >
                            {vibe}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                        Section 05 - Special Wishes
                      </h3>
                      <Textarea
                        value={formData.wishes}
                        onChange={(e) => setFormData({ ...formData, wishes: e.target.value })}
                        placeholder="Candlelight dinners, private villa, surprise moments, dietary needs, etc."
                        rows={4}
                        className="rounded-xl bg-white"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-[#d97706] to-[#f59e0b] text-white font-bold rounded-xl hover:from-[#b45309] hover:to-[#d97706] transition-all shadow-lg uppercase tracking-wider"
                    >
                      Send My Dream Itinerary
                    </Button>
                  </div>
                </form>
              </>
            )}
          </div>
        </section>
      )}

      {/* Services Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground text-balance">Our Travel Services</h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
              We provide complete travel solutions including customized tour packages, affordable flight bookings, and comfortable hotel reservations - all in one place.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a href="/services/umrah-packages" className="group relative rounded-2xl overflow-hidden h-72 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]">
              <Image src="/destinations/kaaba.jpg" alt="Umrah Packages" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold">Umrah Packages</h3>
                <p className="text-sm text-white/80 mt-1">{"STARTING FROM ₹1,25,000"}</p>
              </div>
            </a>
            <a href="/services/cab-services" className="group relative rounded-2xl overflow-hidden h-72 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]">
              <Image src="/destinations/cab-service.jpg" alt="Cab Services" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold">Cab Services</h3>
                <p className="text-sm text-white/80 mt-1">{"STARTING FROM ₹1,499"}</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
