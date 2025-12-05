import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20">
      <Navbar />
      <Hero />
      <Services />
      <Contact />
      
      <footer className="py-8 border-t border-white/10 text-center text-sm text-muted-foreground bg-black">
        <div className="container mx-auto px-4">
          <p>&copy; {new Date().getFullYear()} World Operators LLC. All rights reserved.</p>
          <p className="mt-2 text-xs">Oakland, CA • <a href="https://worldoperators.xyz" className="hover:text-primary">worldoperators.xyz</a></p>
        </div>
      </footer>
    </div>
  );
}
