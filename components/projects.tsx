"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink, Code2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "CredibilityCRM",
    url: "https://www.credibilitycrm.com/",
    subtitle: "AI-Powered Customer Support Platform",
    description:
      "Enterprise-grade helpdesk system with AI-powered ticket routing for multi-tenant management. Streamlines workflows and enhances customer experience.",
    tech: ["React", "Node.js", "Express", "MongoDB", "AI Integration"],
    features: ["Multi-tenant support", "Automated ticket routing", "Workflow management"],
  },
  {
    title: "Response Management System",
    url: "https://responsemanagemment.vercel.app/",
    subtitle: "AI-Powered Social Media Response Management",
    description:
      "Multi-tenant SaaS platform that tracks Instagram & Facebook comments, analyzes sentiment, sends AI-powered auto-replies, and generates qualified leads.",
    tech: ["React", "Node.js", "MongoDB", "AI/ML", "Social Media APIs"],
    features: ["Comment tracking", "Sentiment analysis", "Auto-replies", "Lead generation"],
  },
  {
    title: "TextMitra",
    url: "https://www.textmitra.com/",
    subtitle: "OCR & Document Processing Platform",
    description:
      "Advanced OCR platform that extracts text from images and PDFs instantly. Features multi-language translation, document summarization, and batch processing.",
    tech: ["React", "Node.js", "OCR APIs", "AI/ML"],
    features: ["Image to text conversion", "PDF text extraction", "Multi-language support", "Document summarization"],
  },
  {
    title: "Gaon Zaika",
    url: "https://gaonzaikaa.vercel.app/",
    playStore: "https://play.google.com/store/apps/details?id=com.gaonzaika.app",
    subtitle: "Village Food Delivery & Restaurant Management",
    description:
      "Full-stack Android app connecting rural kitchens and local chefs with nearby customers. Features real-time order tracking, menu management, and secure payments.",
    tech: ["React Native", "Node.js", "Express", "MongoDB"],
    features: ["Real-time tracking", "Menu management", "Secure payments"],
    badge: "📱 Google Play",
  },
  {
    title: "Digital Mistri",
    url: "https://digital-mistrii.vercel.app/",
    playStore: "https://play.google.com/store/apps/details?id=com.khushalyadav535.digital&hl=en_IN",
    subtitle: "Home Services Booking Platform",
    description:
      "On-demand home services app for plumbing, electrical work, AC repair, handpump services. Professional service providers with warranty and 24/7 support.",
    tech: ["React Native", "Node.js", "Express", "MongoDB"],
    features: ["Service booking", "Professional network", "Warranty system", "24/7 support"],
    badge: "📱 Google Play",
  },
  {
    title: "AI Code Reviewer",
    url: "https://ai-code-reviewer-tdjv.vercel.app/",
    subtitle: "AI-Powered Code Review Platform",
    description:
      "Intelligent code analysis tool using LLMs to automatically review and optimize source code for performance, readability, and best practices.",
    tech: ["React", "Node.js", "Express", "MongoDB", "LLM APIs"],
    features: ["Real-time feedback", "Code optimization", "Best practices suggestions"],
  },
  {
    title: "Shree Krishna Medcare",
    url: "https://shreekrishnamedicare.vercel.app/",
    subtitle: "Healthcare Management System",
    description:
      "Comprehensive medical facility management platform with appointment booking, receipt generation, and transparent billing system.",
    tech: ["React", "Node.js", "MongoDB"],
    features: ["Appointment booking", "Receipt generation", "Billing system"],
  },
  {
    title: "CivicConnect Jharkhand",
    url: "https://civicconnect-jharkhand.vercel.app/",
    subtitle: "Civic Issue Reporting Platform",
    description:
      "Community-driven platform for reporting and resolving civic issues in Jharkhand. Helps citizens report problems and track resolution progress.",
    tech: ["React", "Node.js", "MongoDB"],
    features: ["Issue reporting", "Progress tracking", "Community engagement"],
  },
  {
    title: "Kisan Mitra",
    url: "https://kisan-mitra-three.vercel.app/",
    subtitle: "Rural Tech Platform for Farmers",
    description:
      "India's #1 rural tech platform empowering farmers with modern technology from farming to marketing. Digital companion for agricultural needs.",
    tech: ["React", "Node.js", "MongoDB"],
    features: ["Farming solutions", "Market connectivity", "Rural empowerment"],
  },
  {
    title: "Upavan E-Library",
    url: "https://upavan-gyaan-angan.vercel.app/",
    subtitle: "Digital Library Platform",
    description:
      "Beautiful digital library dedicated to knowledge, culture, and community development. A courtyard of learning with extensive resources.",
    tech: ["React", "Node.js"],
    features: ["Digital resources", "Community learning", "Cultural content"],
  },
  {
    title: "Kaliasot Photography",
    url: "https://www.kaliasot.com/",
    subtitle: "Nature Photography Portfolio",
    description: "Stunning collection showcasing the untouched beauty of nature through flora and fauna photography.",
    tech: ["React", "Next.js"],
    features: ["Gallery showcase", "Image optimization", "Responsive design"],
  },
  {
    title: "Sentient Digital",
    url: "https://sentientdigital.in/",
    subtitle: "Corporate Website Re-engineering",
    description:
      "Re-engineered official website with improved performance, SEO optimization, and modern UI. Achieved faster load times through optimized React components.",
    tech: ["React", "Next.js", "SEO optimization"],
    features: ["Performance optimization", "Modern UI", "SEO improvements"],
  },
]

export default function Projects() {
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
      id="projects"
      ref={ref}
      className={`py-24 px-6 transition-opacity duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gradient">Featured Projects</h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto mb-4" />
        <p className="text-center text-muted-foreground mb-16">15+ Production-Grade Applications</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass-card p-6 hover:scale-105 transition-all hover:shadow-2xl hover:shadow-primary/20 group"
            >
              {project.badge && (
                <span className="inline-block px-3 py-1 text-xs font-semibold bg-primary/20 text-primary rounded-full mb-3">
                  {project.badge}
                </span>
              )}

              <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-sm font-semibold text-accent mb-3">{project.subtitle}</p>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

              <div className="mb-4">
                <p className="text-xs font-semibold text-muted-foreground mb-2">Tech Stack:</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="px-2 py-1 text-xs bg-secondary/20 border border-secondary/30 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs font-semibold text-muted-foreground mb-2">Features:</p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  {project.features.slice(0, 3).map((feature, idx) => (
                    <li key={idx}>• {feature}</li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 glass border-primary/50 hover:bg-primary/10 bg-transparent"
                  asChild
                >
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Live
                  </a>
                </Button>
                {project.playStore && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="glass border-accent/50 hover:bg-accent/10 bg-transparent"
                    asChild
                  >
                    <a href={project.playStore} target="_blank" rel="noopener noreferrer">
                      <Code2 className="h-4 w-4" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
