import { motion } from "framer-motion";
import ambassadorsImg from "@assets/generated_images/brand_ambassadors_at_a_tech_event.png";
import vendingImg from "@assets/generated_images/sleek_smart_vending_machine_interface.png";

export function Services() {
  return (
    <section id="services" className="py-32 bg-background relative">
      <div className="container mx-auto px-4">
        
        <div className="flex flex-col lg:flex-row items-end justify-between mb-24 border-b border-foreground/10 pb-8">
          <h2 className="text-5xl md:text-7xl font-display leading-none">
            Our <br/> <span className="italic font-light">Expertise</span>
          </h2>
          <p className="text-muted-foreground max-w-sm mt-8 lg:mt-0 text-right">
            Two distinct lines of business. <br/> One mission: seamless operation.
          </p>
        </div>

        <div className="space-y-32">
          {/* Service 1: Ambassadors */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] overflow-hidden bg-secondary"
            >
              <img 
                src={ambassadorsImg} 
                alt="Brand Ambassadors" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:pl-12"
            >
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground mb-4 block">
                01 — Engagement
              </span>
              <h3 className="text-4xl md:text-5xl font-display mb-8">Experiential Marketing</h3>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed font-light">
                We partner with leading Crypto and AI companies like <a href="https://world.org/world-id" target="_blank" rel="noopener noreferrer" className="text-foreground border-b border-foreground/20 hover:border-foreground transition-colors">World ID</a> to provide professional brand ambassadors. We engage audiences, educate users, and drive adoption for complex technologies.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm tracking-wide uppercase">
                <li className="border-t border-foreground/10 pt-4">Tech-fluent Staff</li>
                <li className="border-t border-foreground/10 pt-4">Event Activation</li>
                <li className="border-t border-foreground/10 pt-4">User Education</li>
                <li className="border-t border-foreground/10 pt-4">Brand Strategy</li>
              </ul>
            </motion.div>
          </div>

          {/* Service 2: Vending */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:pr-12 lg:order-1 order-2"
            >
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground mb-4 block">
                02 — Retail
              </span>
              <h3 className="text-4xl md:text-5xl font-display mb-8">Smart Retail</h3>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed font-light">
                Deploying next-generation smart vending machines and micro-markets. We bring convenience and modern retail experiences to offices, apartments, and public spaces through automated solutions.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm tracking-wide uppercase">
                <li className="border-t border-foreground/10 pt-4">Automated Retail</li>
                <li className="border-t border-foreground/10 pt-4">Micro Markets</li>
                <li className="border-t border-foreground/10 pt-4">24/7 Availability</li>
                <li className="border-t border-foreground/10 pt-4">Smart Analytics</li>
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] overflow-hidden bg-secondary lg:order-2 order-1"
            >
              <img 
                src={vendingImg} 
                alt="Smart Vending" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
