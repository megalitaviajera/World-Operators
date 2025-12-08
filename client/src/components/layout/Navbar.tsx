import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function Navbar() {
  const scrollToContact = () => {
    const contact = document.getElementById('contact');
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:py-8 bg-background/80 backdrop-blur-md"
    >
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
        <Link href="/">
          <a className="text-2xl md:text-3xl font-bold tracking-widest font-display text-foreground uppercase hover:opacity-70 transition-opacity">
            World Operators
          </a>
        </Link>

        <div className="flex items-center gap-8">
          <button 
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-xs md:text-sm font-medium tracking-widest uppercase hover:text-muted-foreground transition-colors"
          >
            Expertise
          </button>
          
          <button 
            onClick={scrollToContact}
            className="text-xs md:text-sm font-medium tracking-widest uppercase hover:text-muted-foreground transition-colors"
          >
            Contact
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
