"use client"

import { useEffect, useRef, useState } from "react"
import { Code2, Trophy, Github } from "lucide-react"
import { Button } from "@/components/ui/button"

const profiles = [
  {
    platform: "LeetCode",
    icon: Code2,
    description: "Problem solving and algorithm challenges",
    url: "#",
    color: "text-yellow-500",
  },
  {
    platform: "GeeksforGeeks",
    icon: Trophy,
    description: "Competitive programming and DSA practice",
    url: "#",
    color: "text-green-500",
  },
  {
    platform: "GitHub",
    icon: Github,
    description: "Open source contributions and projects",
    url: "#",
    color: "text-purple-500",
  },
]

export default function CodingProfiles() {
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
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gradient">Coding Profiles</h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto mb-16" />

        <div className="grid md:grid-cols-3 gap-8">
          {profiles.map((profile, index) => {
            const Icon = profile.icon
            return (
              <div
                key={index}
                className="glass-card p-8 text-center hover:scale-105 transition-all hover:shadow-2xl hover:shadow-primary/20"
              >
                <Icon className={`h-16 w-16 ${profile.color} mx-auto mb-4`} />
                <h3 className="text-2xl font-bold mb-3">{profile.platform}</h3>
                <p className="text-sm text-muted-foreground mb-6">{profile.description}</p>
                <Button
                  variant="outline"
                  className="w-full glass border-primary/50 hover:bg-primary/10 bg-transparent"
                  asChild
                >
                  <a href={profile.url} target="_blank" rel="noopener noreferrer">
                    View Profile
                  </a>
                </Button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
