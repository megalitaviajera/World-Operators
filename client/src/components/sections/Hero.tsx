import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import heroBg from "@assets/generated_images/neutral_minimal_architectural_texture_for_hero_background.png";

export function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col pt-32 pb-20 px-4">
      {/* Editorial Content */}
      <div className="container mx-auto flex flex-col items-center justify-center flex-grow z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <span className="block text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-muted-foreground mb-8">
            Detailed Operations
          </span>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display leading-[0.9] mb-12 text-balance">
            <span className="italic font-light">Bridging</span> the <br/>
            Physical & Digital
          </h1>
          
          <p className="text-lg md:text-xl font-light text-foreground/80 max-w-lg mx-auto leading-relaxed mb-16">
            Elite brand ambassador services for Crypto & AI pioneers. <br className="hidden md:block"/>
            Smart vending solutions for modern spaces.
          </p>

          <div className="w-[1px] h-24 bg-foreground/20 mx-auto" />
        </motion.div>
      </div>

      {/* Abstract Imagery Grid (Inspiration-style) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="absolute bottom-0 left-0 right-0 h-[30vh] opacity-20 pointer-events-none z-0 overflow-hidden"
      >
        <img 
          src={heroBg} 
          alt="Abstract Texture" 
          className="w-full h-full object-cover object-center grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </motion.div>
    </section>
  );
}
