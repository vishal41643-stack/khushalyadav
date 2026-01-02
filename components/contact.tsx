"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Mail, Phone, MapPin, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-24 px-6 transition-opacity duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gradient">Get In Touch</h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto mb-4" />
        <p className="text-center text-muted-foreground mb-16">{"Let's build something amazing together"}</p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="glass-card p-6 hover:scale-105 transition-transform">
              <Mail className="h-8 w-8 text-primary mb-3" />
              <h3 className="text-lg font-bold mb-2">Email</h3>
              <a
                href="mailto:khushalyadav535@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                khushalyadav535@gmail.com
              </a>
            </div>

            <div className="glass-card p-6 hover:scale-105 transition-transform">
              <Phone className="h-8 w-8 text-secondary mb-3" />
              <h3 className="text-lg font-bold mb-2">Phone</h3>
              <a href="tel:+919005754137" className="text-muted-foreground hover:text-primary transition-colors">
                +91-9005754137
              </a>
            </div>

            <div className="glass-card p-6 hover:scale-105 transition-transform">
              <MapPin className="h-8 w-8 text-accent mb-3" />
              <h3 className="text-lg font-bold mb-2">Location</h3>
              <p className="text-muted-foreground">Prayagraj, Uttar Pradesh, India</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="glass border-primary/30 focus:border-primary"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="glass border-primary/30 focus:border-primary"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="glass border-primary/30 focus:border-primary min-h-[150px]"
                  required
                />
              </div>

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                <Send className="h-4 w-4 mr-2" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
