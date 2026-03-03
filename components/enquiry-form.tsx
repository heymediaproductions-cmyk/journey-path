"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Phone, Minus, Plus, CheckCircle2 } from "lucide-react"

interface EnquiryFormProps {
  packageName: string
  variant?: "purple" | "blue"
}

export function EnquiryForm({ packageName, variant = "purple" }: EnquiryFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    travelDate: "",
    travelers: 2,
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.phone) return

    const message = `Hello, I am interested in the ${packageName} package.
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Travel Dates: ${formData.travelDate}
Travellers: ${formData.travelers}
Message: ${formData.message}`

    const encoded = encodeURIComponent(message)
    window.open(`https://wa.me/8525809825?text=${encoded}`, "_blank", "noopener,noreferrer")
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: "", email: "", phone: "", travelDate: "", travelers: 2, message: "" })
    }, 3000)
  }

  const gradientClass = variant === "purple"
    ? "from-[#7c3aed] to-[#a855f7]"
    : "from-[#2563eb] to-[#3b82f6]"

  return (
    <div className="rounded-2xl overflow-hidden shadow-xl border border-border/50 bg-white sticky top-20">
      <div className={`bg-gradient-to-r ${gradientClass} px-6 py-5 text-white`}>
        <h3 className="text-lg font-bold">Plan Your Perfect Trip</h3>
        <p className="text-sm text-white/80">Get a quote</p>
      </div>

      {submitted ? (
        <div className="px-6 py-12 text-center">
          <CheckCircle2 className="w-12 h-12 text-[#22c55e] mx-auto mb-3" />
          <p className="text-lg font-semibold text-foreground">Thank you!</p>
          <p className="text-sm text-muted-foreground mt-1">Our travel expert will contact you shortly.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1 block">Full Name *</label>
            <Input
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Your full name"
              className="rounded-xl"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1 block">Email Address *</label>
            <Input
              required
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="your@email.com"
              className="rounded-xl"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1 block">Phone Number *</label>
            <Input
              required
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 XXXXX XXXXX"
              className="rounded-xl"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1 block">Preferred Travel Dates</label>
            <Input
              type="date"
              value={formData.travelDate}
              onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
              className="rounded-xl"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1 block">Number of Travellers</label>
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="rounded-full h-8 w-8"
                onClick={() => setFormData({ ...formData, travelers: Math.max(1, formData.travelers - 1) })}
              >
                <Minus className="w-3 h-3" />
              </Button>
              <span className="text-lg font-semibold w-8 text-center">{formData.travelers}</span>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="rounded-full h-8 w-8"
                onClick={() => setFormData({ ...formData, travelers: formData.travelers + 1 })}
              >
                <Plus className="w-3 h-3" />
              </Button>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1 block">Special Requests</label>
            <Textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Any special requirements..."
              rows={3}
              className="rounded-xl"
            />
          </div>
          <Button
            type="submit"
            className={`w-full bg-gradient-to-r ${gradientClass} text-white rounded-xl py-3 font-medium hover:opacity-90 transition-opacity`}
          >
            Send Inquiry
          </Button>
          <div className="text-center text-sm text-muted-foreground">Or call us directly</div>
          <a
            href="tel:8525809825"
            className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#22c55e] text-white rounded-xl text-sm font-medium hover:bg-[#16a34a] transition-colors"
          >
            <Phone className="w-4 h-4" /> Call Now
          </a>
        </form>
      )}
    </div>
  )
}
