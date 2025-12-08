import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Contact } from "@/components/sections/Contact";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20">
      <Navbar />
      <Hero />
      <Services />
      <Contact />
      
      <footer className="py-8 border-t border-border text-center text-sm text-muted-foreground bg-secondary/30">
        <div className="container mx-auto px-4">
          <p>&copy; {new Date().getFullYear()} World Operators LLC. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-4 text-xs text-muted-foreground/60">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <span>•</span>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
          <p className="mt-4 text-xs">Oakland, CA • <a href="https://worldoperators.org" className="hover:text-primary">worldoperators.org</a></p>
        </div>
      </footer>
    </div>
  );
}
