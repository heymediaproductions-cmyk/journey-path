"use client"

import { useState, useMemo } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Phone, Mail, CheckCircle2 } from "lucide-react"

function generateCaptcha() {
  const a = Math.floor(Math.random() * 10) + 1
  const b = Math.floor(Math.random() * 10) + 1
  return { a, b, answer: a + b }
}

export default function ContactPage() {
  const [captcha, setCaptcha] = useState(generateCaptcha)
  const [captchaInput, setCaptchaInput] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    city: "",
    email: "",
    phone: "",
    whatsapp: "",
    destination: "",
    travelDate: "",
    people: "",
    vacationType: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (parseInt(captchaInput) !== captcha.answer) {
      toast.error("Incorrect captcha answer. Please try again.")
      setCaptcha(generateCaptcha())
      setCaptchaInput("")
      return
    }

    const msg = `Hello, I would like to enquire about a trip.
Name: ${formData.name}
City: ${formData.city}
Email: ${formData.email}
Phone: ${formData.phone}
WhatsApp: ${formData.whatsapp}
Destination: ${formData.destination}
Travel Date: ${formData.travelDate}
Number of People: ${formData.people}
Vacation Type: ${formData.vacationType}`

    window.open(`https://wa.me/918525809825?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer")
    toast.success("Your enquiry has been sent successfully! We will contact you shortly on WhatsApp.")
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: "", city: "", email: "", phone: "", whatsapp: "", destination: "", travelDate: "", people: "", vacationType: "" })
      setCaptchaInput("")
      setCaptcha(generateCaptcha())
    }, 4000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Contact Section with world map background */}
      <section className="relative py-20 min-h-[80vh]">
        {/* World map background (CSS pattern) */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 600'%3E%3Cpath d='M0 300c120-80 240-160 400-120s280 160 440 120 280-160 400-120 200 80 200 120V600H0Z' fill='%232563eb' fill-opacity='.3'/%3E%3C/svg%3E")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            {/* Left - Contact Details */}
            <div className="lg:col-span-2 flex flex-col justify-center">
              <h2 className="text-4xl font-serif font-bold text-foreground mb-8">Stay Connected</h2>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#eff6ff] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#2563eb]" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone Number</p>
                    <a href="tel:8525809825" className="text-lg font-semibold text-foreground hover:text-[#2563eb] transition-colors">
                      8525809825
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#eff6ff] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#2563eb]" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a href="mailto:raffiqbusiness@gmail.com" className="text-lg font-semibold text-foreground hover:text-[#2563eb] transition-colors">
                      raffiqbusiness@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-xl border border-border/50 p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle2 className="w-16 h-16 text-[#22c55e] mx-auto mb-4" />
                    <h3 className="text-2xl font-serif font-bold text-foreground">Thank you!</h3>
                    <p className="text-muted-foreground mt-2">We will contact you shortly on WhatsApp.</p>
                  </div>
                ) : (
                  <>
                    <h3 className="text-2xl font-serif font-bold text-foreground mb-6">Book Your Dream Vacay Today!</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">Name *</label>
                          <Input required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Your name" className="rounded-xl" />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">City of Residence *</label>
                          <Input required value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} placeholder="Chennai" className="rounded-xl" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">Email *</label>
                          <Input required type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="your@email.com" className="rounded-xl" />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">Phone Number *</label>
                          <Input required type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" className="rounded-xl" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">WhatsApp (optional)</label>
                          <Input value={formData.whatsapp} onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })} placeholder="WhatsApp number" className="rounded-xl" />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">Travel Destination *</label>
                          <Input required value={formData.destination} onChange={(e) => setFormData({ ...formData, destination: e.target.value })} placeholder="Singapore, Dubai..." className="rounded-xl" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">Date of Travel *</label>
                          <Input required type="date" value={formData.travelDate} onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })} className="rounded-xl" />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">No. of People *</label>
                          <Input required type="number" min="1" value={formData.people} onChange={(e) => setFormData({ ...formData, people: e.target.value })} placeholder="2" className="rounded-xl" />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1 block">Vacation Type *</label>
                          <select
                            required
                            value={formData.vacationType}
                            onChange={(e) => setFormData({ ...formData, vacationType: e.target.value })}
                            className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm"
                          >
                            <option value="">Select type</option>
                            <option value="Honeymoon">Honeymoon</option>
                            <option value="Family">Family</option>
                            <option value="Friends">Friends</option>
                            <option value="Solo">Solo</option>
                            <option value="Business">Business</option>
                          </select>
                        </div>
                      </div>

                      {/* Captcha */}
                      <div className="flex items-center gap-4 bg-[#f8fafc] rounded-xl p-4">
                        <span className="text-sm font-medium text-foreground">
                          {captcha.a} + {captcha.b} = ?
                        </span>
                        <Input
                          required
                          type="number"
                          value={captchaInput}
                          onChange={(e) => setCaptchaInput(e.target.value)}
                          placeholder="Answer"
                          className="rounded-xl w-24"
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full py-3 bg-[#eab308] text-[#1c1917] rounded-xl font-bold text-base hover:bg-[#ca8a04] transition-colors uppercase tracking-wider"
                      >
                        Submit
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
