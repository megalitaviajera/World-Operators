import { motion } from "framer-motion";
import { Cpu, Store, ArrowRight } from "lucide-react";
import ambassadorsImg from "@assets/generated_images/brand_ambassadors_at_a_tech_event.png";
import vendingImg from "@assets/generated_images/sleek_smart_vending_machine_interface.png";

export function Services() {
  return (
    <section id="services" className="py-24 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">Our Expertise</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Two distinct lines of business, one mission: seamless operation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Service 1: Ambassadors */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card h-[600px] shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="absolute inset-0">
              <img 
                src={ambassadorsImg} 
                alt="Brand Ambassadors" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-20 grayscale group-hover:grayscale-0 group-hover:opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center mb-6 border border-primary/10">
                <Cpu className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-3xl font-bold font-display mb-4 text-foreground">Experiential Marketing</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We partner with leading Crypto and AI companies like <a href="https://world.org/world-id" target="_blank" rel="noopener noreferrer" className="text-foreground font-medium hover:underline">World ID</a> to provide professional brand ambassadors. We engage audiences, educate users, and drive adoption for complex technologies.
              </p>
              <ul className="space-y-2 mb-8 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-foreground" /> Tech-fluent Staff</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-foreground" /> Event Activation</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-foreground" /> User Education</li>
              </ul>
            </div>
          </motion.div>

          {/* Service 2: Vending */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card h-[600px] shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="absolute inset-0">
              <img 
                src={vendingImg} 
                alt="Smart Vending" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-20 grayscale group-hover:grayscale-0 group-hover:opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center mb-6 border border-primary/10">
                <Store className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-3xl font-bold font-display mb-4 text-foreground">Smart Retail</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Deploying next-generation smart vending machines and micro-markets. We bring convenience and modern retail experiences to offices, apartments, and public spaces.
              </p>
              <ul className="space-y-2 mb-8 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-foreground" /> Automated Retail</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-foreground" /> Micro Markets</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-foreground" /> 24/7 Availability</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
