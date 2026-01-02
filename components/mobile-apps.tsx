"use client"

import { useEffect, useRef, useState } from "react"
import { Smartphone, Download, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

const apps = [
  {
    name: "Gaon Zaika",
    subtitle: "Village Food Delivery App",
    description: "Connecting rural kitchens with customers for authentic village cuisine delivery",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.gaonzaika.app",
    icon: "🍽️",
  },
  {
    name: "Digital Mistri",
    subtitle: "Home Services Platform",
    description: "On-demand home services for plumbing, electrical, AC repair, and more",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.khushalyadav535.digital&hl=en_IN",
    icon: "🔧",
  },
]

export default function MobileApps() {
  const [isVisible, setIsVisible] = useState(false)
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

  return (
    <section
      ref={ref}
      className={`py-24 px-6 transition-opacity duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gradient">Published Mobile Apps</h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto mb-4" />
        <p className="text-center text-muted-foreground mb-16 flex items-center justify-center gap-2">
          <Smartphone className="h-5 w-5" />
          Available on Google Play Store
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {apps.map((app, index) => (
            <div
              key={index}
              className="glass-card p-8 hover:scale-105 transition-all hover:shadow-2xl hover:shadow-primary/20"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="text-5xl">{app.icon}</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-1">{app.name}</h3>
                  <p className="text-sm font-semibold text-primary">{app.subtitle}</p>
                </div>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">{app.description}</p>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                  <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                  <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                  <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                  <Star className="h-4 w-4 fill-gray-500 text-gray-500" />
                </div>
                <span className="text-sm text-muted-foreground">Play Store</span>
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90" asChild>
                <a href={app.playStoreUrl} target="_blank" rel="noopener noreferrer">
                  <Download className="h-4 w-4 mr-2" />
                  Download on Play Store
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
