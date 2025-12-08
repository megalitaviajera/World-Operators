import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/neutral_minimal_architectural_texture_for_hero_background.png";

export function Hero() {
  const scrollToServices = () => {
    const services = document.getElementById('services');
    if (services) {
      services.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Abstract Architecture" 
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/20 to-white dark:from-black/60 dark:via-black/20 dark:to-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/20 text-foreground text-sm font-medium mb-6 backdrop-blur-sm">
            Oakland • San Francisco • Silicon Valley
          </span>
          <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight mb-6 leading-tight text-foreground">
            Bridging the <span className="text-gradient-primary">Physical</span> <br />
            and <span className="text-gradient-primary">Digital</span> Worlds
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            We provide elite brand ambassador services for Crypto & AI pioneers and deploy smart vending solutions for modern spaces.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              onClick={scrollToServices}
              className="bg-primary text-primary-foreground hover:bg-primary/90 min-w-[160px] h-12 text-base font-medium rounded-full"
            >
              Our Services
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="border-input hover:bg-accent hover:text-accent-foreground min-w-[160px] h-12 text-base font-medium rounded-full bg-white/50 backdrop-blur-sm"
            >
              Contact Us
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-muted-foreground"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown className="w-6 h-6 opacity-50" />
      </motion.div>
    </section>
  );
}
