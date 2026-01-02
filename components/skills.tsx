"use client"

import { useEffect, useRef, useState } from "react"
import { Code2, Palette, Server, Brain, Wrench } from "lucide-react"

const skillsData = [
  {
    icon: Code2,
    title: "Languages",
    skills: ["C++", "C", "Python", "JavaScript", "SQL"],
  },
  {
    icon: Palette,
    title: "Frontend",
    skills: ["HTML5", "CSS3", "React.js", "React Native", "Bootstrap", "Tailwind CSS"],
  },
  {
    icon: Server,
    title: "Backend",
    skills: ["Node.js", "Express.js", "MongoDB", "MySQL"],
  },
  {
    icon: Brain,
    title: "AI & Automation",
    skills: ["N8N", "RAG", "AI Agents", "LLMs", "OCR Integration"],
  },
  {
    icon: Wrench,
    title: "Tools & Others",
    skills: ["Git", "Vercel", "RESTful APIs", "Workflow Automation"],
  },
]

export default function Skills() {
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
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gradient">Skills & Expertise</h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto mb-16" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={index}
                className="glass-card p-6 hover:scale-105 transition-all hover:shadow-2xl hover:shadow-primary/20"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Icon className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-sm bg-primary/20 border border-primary/30 rounded-full hover:bg-primary/30 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
