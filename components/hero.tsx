"use client"

import { useEffect, useRef } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Sphere, MeshDistortMaterial, Float } from "@react-three/drei"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, ChevronDown } from "lucide-react"

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[1, 100, 200]} scale={2.4}>
          <MeshDistortMaterial color="#6366f1" attach="material" distort={0.5} speed={2} roughness={0} />
        </Sphere>
      </Float>
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
    </>
  )
}

export default function Hero() {
  const textRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const text = "Building Digital Experiences with AI & Code"
    let index = 0
    const element = textRef.current

    if (!element) return

    element.textContent = ""

    const interval = setInterval(() => {
      if (index < text.length) {
        element.textContent += text[index]
        index++
      } else {
        clearInterval(interval)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [])

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <Scene />
        </Canvas>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-6xl mx-auto px-6 text-center">
        <div className="glass-card p-12 animate-fade-in">
          <h1 ref={textRef} className="text-5xl md:text-7xl font-bold mb-6 text-gradient min-h-[4rem]"></h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-4">
            Software Engineer | Full Stack Developer | AI Solutions Architect
          </p>
          <p className="text-lg text-muted-foreground/80 mb-8">Prayagraj, Uttar Pradesh, India</p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <Button
              size="lg"
              onClick={scrollToProjects}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              View Projects
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={scrollToContact}
              className="glass border-primary/50 hover:bg-primary/10 bg-transparent"
            >
              Get In Touch
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 justify-center">
            <a
              href="https://www.linkedin.com/in/khushal-yadav-27a178220/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass p-3 rounded-full hover:bg-primary/20 transition-all hover:scale-110"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="https://github.com/KhushalYadav535"
              target="_blank"
              rel="noopener noreferrer"
              className="glass p-3 rounded-full hover:bg-primary/20 transition-all hover:scale-110"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="mailto:khushalyadav535@gmail.com"
              className="glass p-3 rounded-full hover:bg-primary/20 transition-all hover:scale-110"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-primary" />
        </div>
      </div>
    </section>
  )
}
