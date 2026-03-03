"use client"

import { useState } from "react"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Plane, Calendar, Users, MapPin } from "lucide-react"

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"umrah" | "tour">("umrah")
  const [selectedPlan, setSelectedPlan] = useState("economy")

  const handleEnquiry = () => {
    const message = encodeURIComponent("Hello, I would like to enquire about your travel packages.")
    window.open(`https://wa.me/8525809825?text=${message}`, "_blank", "noopener,noreferrer")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[100svh] flex flex-col items-center justify-end">
        {/* Full-frame background video - mobile optimized */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ minWidth: '100%', minHeight: '100%' }}
        >
          <source src="/video/click4.mp4" type="video/mp4" />
        </video>

        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />

        {/* Hero Text */}
        <div className="relative z-10 text-center mb-6 md:mb-8 px-4 pt-24">
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight text-balance drop-shadow-lg">
            Plan Your Perfect Journey
            <br />
            <span className="text-white/90">Without the Stress.</span>
          </h1>
        </div>

        {/* Enquiry Card */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-3 sm:px-4 mb-6 md:mb-12">
          <div className="bg-black/30 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 p-4 sm:p-6 md:p-8">
            {/* Tabs */}
            <div className="flex gap-6 mb-6 border-b border-white/20 pb-3">
              <button
                onClick={() => setActiveTab("umrah")}
                className={`text-sm font-semibold pb-2 transition-all ${
                  activeTab === "umrah"
                    ? "text-[#2563eb] border-b-2 border-[#2563eb]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Umrah Enquiry
              </button>
              <button
                onClick={() => setActiveTab("tour")}
                className={`text-sm font-semibold pb-2 transition-all ${
                  activeTab === "tour"
                    ? "text-[#2563eb] border-b-2 border-[#2563eb]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Tour Packages
              </button>
            </div>

            {/* Radio Options */}
            <div className="flex gap-4 mb-6">
              {["economy", "standard", "premium"].map((plan) => (
                <label key={plan} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="plan"
                    value={plan}
                    checked={selectedPlan === plan}
                    onChange={() => setSelectedPlan(plan)}
                    className="w-4 h-4 accent-[#2563eb]"
                  />
                  <span className="text-sm font-medium text-white capitalize">{plan}</span>
                </label>
              ))}
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-white/80 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> From
                </label>
                <select className="w-full bg-white/90 rounded-xl px-3 py-2.5 text-sm text-foreground border-0 outline-none">
                  <option>Chennai, India</option>
                  <option>Mumbai, India</option>
                  <option>Delhi, India</option>
                  <option>Bangalore, India</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-white/80 flex items-center gap-1">
                  <Plane className="w-3 h-3" /> Package
                </label>
                <select className="w-full bg-white/90 rounded-xl px-3 py-2.5 text-sm text-foreground border-0 outline-none">
                  <option>{"Mecca & Medina"}</option>
                  <option>Mecca Only</option>
                  <option>Premium Umrah</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-white/80 flex items-center gap-1">
                  <Users className="w-3 h-3" /> Travelers
                </label>
                <select className="w-full bg-white/90 rounded-xl px-3 py-2.5 text-sm text-foreground border-0 outline-none">
                  <option>2</option>
                  <option>1</option>
                  <option>3</option>
                  <option>4</option>
                  <option>5+</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-white/80 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> Preferred Date
                </label>
                <input
                  type="date"
                  defaultValue="2025-12-26"
                  className="w-full bg-white/90 rounded-xl px-3 py-2.5 text-sm text-foreground border-0 outline-none"
                />
              </div>
              <button
                onClick={handleEnquiry}
                className="bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white rounded-full px-6 py-2.5 text-sm font-semibold hover:from-[#1d4ed8] hover:to-[#2563eb] transition-all shadow-lg"
              >
                {"Enquire Now →"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#2563eb]">4+</p>
              <p className="text-sm text-muted-foreground mt-1">Years Of Expertise</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#2563eb]">45+</p>
              <p className="text-sm text-muted-foreground mt-1">Countries</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#2563eb]">150+</p>
              <p className="text-sm text-muted-foreground mt-1">Destinations</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-[#2563eb]">24/7</p>
              <p className="text-sm text-muted-foreground mt-1">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations Preview */}
      <section className="py-16 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground text-balance">Popular Destinations</h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">Discover breathtaking international destinations with our carefully curated travel experiences</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Singapore", duration: "3 Nights / 4 Days", price: "Rs. 58,999", image: "/destinations/singapore.jpg", slug: "singapore" },
              { name: "Turkey", duration: "7 Nights / 8 Days", price: "Rs. 162,999", image: "/destinations/turkey.jpg", slug: "turkey" },
              { name: "Dubai, Abu Dhabi, Sharjah", duration: "6 Nights / 7 Days", price: "Rs. 82,999", image: "/destinations/dubai.jpg", slug: "abu-dhabi-dubai-sharjah" },
            ].map((dest) => (
              <a
                key={dest.slug}
                href={`/top-destinations/${dest.slug}`}
                className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 bg-white"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium text-foreground">
                    {dest.duration}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-foreground text-lg">{dest.name}</h3>
                  <p className="text-[#7c3aed] font-bold mt-1">{"From "}{dest.price}</p>
                </div>
              </a>
            ))}
          </div>
          <div className="text-center mt-10">
            <a
              href="/top-destinations"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white rounded-full font-medium hover:opacity-90 transition-opacity shadow-lg"
            >
              {"View All Destinations →"}
            </a>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground text-balance">Our Travel Services</h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
              We provide complete travel solutions including customized tour packages, affordable flight bookings, and comfortable hotel reservations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a href="/services/umrah-packages" className="group relative rounded-2xl overflow-hidden h-72 shadow-lg hover:shadow-xl transition-all">
              <Image src="/destinations/kaaba.jpg" alt="Umrah Packages" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold">Umrah Packages</h3>
                <p className="text-sm text-white/80 mt-1">{"STARTING FROM ₹1,25,000"}</p>
              </div>
            </a>
            <a href="/services/cab-services" className="group relative rounded-2xl overflow-hidden h-72 shadow-lg hover:shadow-xl transition-all">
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
