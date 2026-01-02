"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, Briefcase, Users } from "lucide-react"

export default function About() {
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
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gradient">About Me</h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto mb-16" />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Bio */}
          <div className="glass-card p-8 hover:scale-105 transition-transform">
            <h3 className="text-2xl font-bold mb-4">Who I Am</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Passionate Software Engineer with expertise in building scalable web applications, AI-powered solutions,
              and mobile apps. Specialized in full-stack development using MERN stack, AI integration with RAG chatbots,
              and creating seamless user experiences.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Successfully deployed 15+ production-grade projects and mentored 200+ students in web development.
            </p>
          </div>

          {/* Current Role */}
          <div className="glass-card p-8 hover:scale-105 transition-transform">
            <Briefcase className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Currently</h3>
            <p className="text-lg font-semibold text-primary mb-1">Software Engineer</p>
            <p className="text-muted-foreground mb-4">Sentient Digital • March 2025 - Present</p>
            <p className="text-sm text-muted-foreground">
              Building AI-powered solutions, RAG chatbots, and full-stack applications
            </p>
          </div>

          {/* Education */}
          <div className="glass-card p-8 hover:scale-105 transition-transform">
            <GraduationCap className="h-8 w-8 text-secondary mb-4" />
            <h3 className="text-xl font-bold mb-2">Education</h3>
            <p className="text-lg font-semibold mb-1">B.Tech in Computer Science</p>
            <p className="text-muted-foreground mb-2">Babu Banarasi Das Institute of Technology</p>
            <p className="text-sm text-muted-foreground">2020-2024 • CGPA: 7.51</p>
          </div>

          {/* Mentorship */}
          <div className="glass-card p-8 hover:scale-105 transition-transform">
            <Users className="h-8 w-8 text-accent mb-4" />
            <h3 className="text-xl font-bold mb-2">Community Impact</h3>
            <p className="text-lg font-semibold text-accent mb-2">200+ Students Mentored</p>
            <p className="text-sm text-muted-foreground mb-2">Web Development & C++ Programming</p>
            <p className="text-sm text-muted-foreground">
              Organized Hacktoberfest 2022 with 300% increase in contributions
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
