import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import Experience from "@/components/experience"
import Projects from "@/components/projects"
import MobileApps from "@/components/mobile-apps"
import Achievements from "@/components/achievements"
import CodingProfiles from "@/components/coding-profiles"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <MobileApps />
      <Achievements />
      <CodingProfiles />
      <Contact />
      <Footer />
    </main>
  )
}
