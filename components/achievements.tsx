"use client"

import { useEffect, useRef, useState } from "react"
import { Trophy, Users, Rocket, Award } from "lucide-react"

const achievements = [
  {
    icon: Users,
    title: "200+ Students Mentored",
    description: "Mentored students on Web Development and C++ programming",
  },
  {
    icon: Trophy,
    title: "Hacktoberfest 2022",
    description: "Organized event with 300% increase in open-source contributions",
  },
  {
    icon: Rocket,
    title: "15+ Production Apps",
    description: "Built and deployed production-grade applications",
  },
  {
    icon: Award,
    title: "2 Published Apps",
    description: "Mobile apps available on Google Play Store",
  },
]

export default function Achievements() {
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
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gradient">Achievements & Impact</h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto mb-16" />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <div
                key={index}
                className="glass-card p-6 text-center hover:scale-105 transition-all hover:shadow-2xl hover:shadow-primary/20"
              >
                <Icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">{achievement.title}</h3>
                <p className="text-sm text-muted-foreground">{achievement.description}</p>
              </div>
            )
          })}
        </div>

        {/* Certifications */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8">Certifications</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card p-6 hover:scale-105 transition-transform">
              <Award className="h-8 w-8 text-secondary mb-3" />
              <h4 className="text-lg font-bold mb-2">Mastering Data Structures and Algorithms</h4>
              <p className="text-sm text-muted-foreground">CodeHelp</p>
            </div>
            <div className="glass-card p-6 hover:scale-105 transition-transform">
              <Award className="h-8 w-8 text-accent mb-3" />
              <h4 className="text-lg font-bold mb-2">Web Development</h4>
              <p className="text-sm text-muted-foreground">Internshala Training</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
