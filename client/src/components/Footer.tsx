import { Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary/20 border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h3 className="font-display font-bold text-lg text-white">Dhanushree GM</h3>
          <p className="text-muted-foreground text-sm mt-1">
            Built with React, Tailwind, and Framer Motion.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a href="https://github.com/Bindumanohar" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-accent transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
            <Twitter className="w-5 h-5" />
          </a>
        </div>

        <div className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} All rights reserved.
        </div>
      </div>
    </footer>
  );
}
