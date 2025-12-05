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
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card h-[600px]"
          >
            <div className="absolute inset-0">
              <img 
                src={ambassadorsImg} 
                alt="Brand Ambassadors" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-50 group-hover:opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-6 border border-primary/30 backdrop-blur-sm">
                <Cpu className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-3xl font-bold font-display mb-4">Experiential Marketing</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                We partner with leading Crypto and AI companies like <a href="https://world.org/world-id" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">World ID</a> to provide professional brand ambassadors. We engage audiences, educate users, and drive adoption for complex technologies.
              </p>
              <ul className="space-y-2 mb-8 text-sm text-gray-400">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Tech-fluent Staff</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Event Activation</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> User Education</li>
              </ul>
            </div>
          </motion.div>

          {/* Service 2: Vending */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card h-[600px]"
          >
            <div className="absolute inset-0">
              <img 
                src={vendingImg} 
                alt="Smart Vending" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-50 group-hover:opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-6 border border-blue-500/30 backdrop-blur-sm">
                <Store className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-3xl font-bold font-display mb-4">Smart Retail</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Deploying next-generation smart vending machines and micro-markets. We bring convenience and modern retail experiences to offices, apartments, and public spaces.
              </p>
              <ul className="space-y-2 mb-8 text-sm text-gray-400">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Automated Retail</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Micro Markets</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-400" /> 24/7 Availability</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
