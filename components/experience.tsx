"use client"

import { useEffect, useRef, useState } from "react"
import { Building2, MapPin, CheckCircle2 } from "lucide-react"

const experiences = [
  {
    title: "Software Engineer",
    company: "Sentient Digital",
    location: "Indore, Madhya Pradesh",
    period: "March 2025 - Present",
    achievements: [
      "Developed Society Management System & Helpdesk Platform using ReactJS, Node.js, Express, MongoDB",
      "Built AI-powered RAG chatbots: Mr. Clean, MNS Bank Bhopal, TextMitra",
      "Integrated OCR technology in TextMitra for automatic text extraction from images/PDFs",
      "Re-engineered official Sentient Digital website improving performance & SEO",
      "Implemented real-time conversation handling and workflow automation using n8n",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Indsac Softech",
    location: "Remote",
    period: "Nov 2024 - March 2025",
    achievements: [
      "Developed scalable CRM web application using ReactJS and MySQL",
      "Optimized front-end performance and backend architecture",
      "Delivered seamless and robust user experience",
    ],
  },
]

export default function Experience() {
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
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gradient">Professional Experience</h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto mb-16" />

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full -translate-x-[7px] md:-translate-x-2 mt-2 ring-4 ring-background" />

                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                  <div className="glass-card p-6 hover:scale-105 transition-transform ml-8 md:ml-0">
                    <div className="flex items-start gap-3 mb-4">
                      <Building2 className="h-6 w-6 text-primary flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-1">{exp.title}</h3>
                        <p className="text-lg text-primary font-semibold mb-1">{exp.company}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                          <MapPin className="h-4 w-4" />
                          <span>{exp.location}</span>
                        </div>
                        <p className="text-sm text-accent font-medium">{exp.period}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {exp.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-muted-foreground leading-relaxed">{achievement}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
