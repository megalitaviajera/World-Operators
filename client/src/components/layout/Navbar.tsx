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
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-white/10 bg-background/80 backdrop-blur-md"
    >
      <Link href="/" className="text-xl font-bold tracking-tighter font-display text-foreground hover:opacity-80 transition-opacity">
        WORLD OPERATORS
      </Link>

      <Button 
        onClick={scrollToContact}
        variant="outline" 
        className="hidden sm:flex border-primary/50 hover:bg-primary/10 hover:text-primary transition-all"
      >
        Get in Touch
      </Button>
    </motion.nav>
  );
}
