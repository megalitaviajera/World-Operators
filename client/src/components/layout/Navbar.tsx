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
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-black/5 dark:border-white/5 bg-white/80 dark:bg-black/80 backdrop-blur-md"
    >
      <Link href="/">
        <a className="text-xl font-bold tracking-tighter font-display text-foreground hover:opacity-80 transition-opacity">
          WORLD OPERATORS
        </a>
      </Link>

      <Button 
        onClick={scrollToContact}
        variant="outline" 
        className="hidden sm:flex border-primary/20 hover:bg-primary/5 hover:text-primary transition-all rounded-full"
      >
        Get in Touch
      </Button>
    </motion.nav>
  );
}
