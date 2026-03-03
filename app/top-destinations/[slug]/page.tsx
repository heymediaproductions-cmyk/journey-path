"use client"

import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { EnquiryForm } from "@/components/enquiry-form"
import { destinations } from "@/lib/destinations-data"
import { notFound } from "next/navigation"
import { use } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Plane,
  Car,
  Hotel,
  UtensilsCrossed,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Clock,
  MapPin,
  Download,
  AlertCircle,
  IndianRupee,
} from "lucide-react"

const featureIcons: Record<string, React.ReactNode> = {
  "Flight Tickets": <Plane className="w-6 h-6 text-[#7c3aed]" />,
  "A/C Transfers": <Car className="w-6 h-6 text-[#7c3aed]" />,
  "Star Hotel Accommodation": <Hotel className="w-6 h-6 text-[#7c3aed]" />,
  "Meals": <UtensilsCrossed className="w-6 h-6 text-[#7c3aed]" />,
}

export default function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const destination = destinations.find((d) => d.slug === slug)

  if (!destination) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[55vh] min-h-[420px]">
        <Image
          src={destination.heroImage}
          alt={destination.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          <nav className="text-sm text-white/70 mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 inline mx-1" />
            <Link href="/top-destinations" className="hover:text-white transition-colors">Top Destinations</Link>
            <ChevronRight className="w-3 h-3 inline mx-1" />
            <span className="text-white">{destination.name}</span>
          </nav>
          <span className="px-4 py-1.5 bg-[#7c3aed]/80 text-white text-xs font-semibold rounded-full mb-4">
            {destination.duration}
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white text-balance">
            {destination.subtitle}
          </h1>
          <p className="text-white/80 mt-2 flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            {destination.location}
          </p>
          <p className="text-white/60 text-sm mt-1">
            Places Covered: {destination.placesCovered}
          </p>
          <p className="mt-4 text-white font-bold text-xl">
            Starting From <span className="text-[#c084fc]">Rs. {destination.priceNumber}</span>
          </p>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="max-w-7xl mx-auto px-4 -mt-12 relative z-10 mb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {destination.features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-xl p-5 shadow-lg border border-border/50 text-center"
            >
              <div className="flex justify-center mb-3">
                {featureIcons[feature.title] || <Plane className="w-6 h-6 text-[#7c3aed]" />}
              </div>
              <h3 className="text-sm font-semibold text-foreground">{feature.title}</h3>
              <p className="text-xs text-muted-foreground mt-1">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left - Trip Details */}
          <div className="lg:col-span-2 space-y-10">
            {/* Trip Details Accordion */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-serif font-bold text-foreground">Trip Details</h2>
                <button className="flex items-center gap-1.5 text-[#7c3aed] text-sm font-medium hover:underline">
                  <Download className="w-4 h-4" /> Download Itinerary
                </button>
              </div>

              <Accordion type="single" collapsible className="space-y-3">
                {destination.itinerary.map((day) => (
                  <AccordionItem
                    key={day.day}
                    value={`day-${day.day}`}
                    className="border border-border/50 rounded-xl overflow-hidden bg-white shadow-sm"
                  >
                    <AccordionTrigger className="px-5 py-4 hover:no-underline hover:bg-[#faf5ff] transition-colors">
                      <span className="text-sm font-semibold text-foreground">
                        Day {day.day} - {day.title}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="px-5 pb-5">
                      <div className="relative h-48 rounded-xl overflow-hidden mb-4">
                        <Image
                          src={day.image}
                          alt={`Day ${day.day} - ${day.title}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <ul className="space-y-2">
                        {day.points.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="w-2 h-2 rounded-full bg-[#7c3aed] mt-1.5 shrink-0" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Inclusions & Exclusions */}
            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
                {"Inclusions & Exclusions"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-[#f0fdf4] rounded-xl p-6 border border-[#bbf7d0]">
                  <h3 className="font-semibold text-[#16a34a] mb-4">Inclusions</h3>
                  <ul className="space-y-3">
                    {destination.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                        <CheckCircle2 className="w-4 h-4 text-[#22c55e] shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-[#fef2f2] rounded-xl p-6 border border-[#fecaca]">
                  <h3 className="font-semibold text-[#dc2626] mb-4">Exclusions</h3>
                  <ul className="space-y-3">
                    {destination.exclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                        <XCircle className="w-4 h-4 text-[#ef4444] shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Things to Know */}
            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Things to Know Before Your Visit</h2>
              <div className="bg-[#fffbeb] rounded-xl p-6 border border-[#fde68a]">
                <ul className="space-y-3">
                  {destination.thingsToKnow.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                      <AlertCircle className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Booking & Cancellation Policy */}
            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
                {"Booking & Cancellation Policy"}
              </h2>
              <Accordion type="single" collapsible className="space-y-3">
                <AccordionItem value="confirmation" className="border border-border/50 rounded-xl overflow-hidden bg-white shadow-sm">
                  <AccordionTrigger className="px-5 py-4 hover:no-underline hover:bg-[#faf5ff] transition-colors">
                    <span className="text-sm font-semibold text-foreground">Confirmation Policy</span>
                  </AccordionTrigger>
                  <AccordionContent className="px-5 pb-5">
                    <ul className="space-y-2">
                      {destination.confirmationPolicy.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-[#7c3aed] shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="cancellation" className="border border-border/50 rounded-xl overflow-hidden bg-white shadow-sm">
                  <AccordionTrigger className="px-5 py-4 hover:no-underline hover:bg-[#faf5ff] transition-colors">
                    <span className="text-sm font-semibold text-foreground">Cancellation Charges</span>
                  </AccordionTrigger>
                  <AccordionContent className="px-5 pb-5">
                    <ul className="space-y-2">
                      {destination.cancellationCharges.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <IndianRupee className="w-4 h-4 text-[#ef4444] shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-muted-foreground mt-3 italic">
                      Charges within 48 hours subject to actual expenses.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {/* Right - Enquiry Form */}
          <div>
            <EnquiryForm packageName={destination.subtitle} variant="purple" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
