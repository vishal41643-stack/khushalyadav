import { Github, Linkedin, Mail, Code2 } from "lucide-react"

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-2 text-gradient">Khushal Yadav</h3>
            <p className="text-sm text-muted-foreground">Full Stack Developer & AI Engineer</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#projects" className="hover:text-primary transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="mailto:khushalyadav535@gmail.com" className="hover:text-primary transition-colors">
                  Email
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-bold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="glass p-3 rounded-full hover:bg-primary/20 transition-all hover:scale-110"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://github.com"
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
              <a href="#" className="glass p-3 rounded-full hover:bg-primary/20 transition-all hover:scale-110">
                <Code2 className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-border/50 text-center">
          <p className="text-sm text-muted-foreground">© 2025 Khushal Yadav. Built with passion and code.</p>
        </div>
      </div>
    </footer>
  )
}
