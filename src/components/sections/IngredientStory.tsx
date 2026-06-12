import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Droplet, Leaf, Shield } from "lucide-react";
import { GShape } from "../ui/GShape";

const ingredients = [
  {
    title: "Jeju Extract",
    desc: "Sourced straight from volcanic soils to calm your barrier and reduce redness.",
    icon: <Leaf className="text-secondary-mint" size={32} />,
    color: "bg-secondary-mint/20"
  },
  {
    title: "Tomato Extract",
    desc: "Nature's glow-up. Packed with lycopene to fight free radicals and brighten.",
    icon: <Droplet className="text-primary-coral" size={32} />,
    color: "bg-primary-coral/20"
  },
  {
    title: "Mineral Shield",
    desc: "100% invisible zinc oxide. No chalky cast, just pure protection.",
    icon: <Shield className="text-primary-yellow" size={32} />,
    color: "bg-primary-yellow/20"
  }
];

export function IngredientStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.9]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

  return (
    <section ref={containerRef} id="ingredients" className="py-32 bg-primary-cream relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[800px] pointer-events-none opacity-20">
        <GShape animate color="var(--primary-peach)" blur />
      </div>

      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side Visual */}
        <motion.div 
          style={{ scale, rotate }}
          className="relative h-[50vh] lg:h-[70vh] rounded-[3rem] overflow-hidden shadow-2xl glass-dark flex items-center justify-center p-8"
        >
          {/* Abstract representation of ingredients */}
          <div className="relative w-full h-full rounded-[2rem] overflow-hidden group">
             <img 
              src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=800" 
              alt="Texture shot" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-coral/40 to-transparent mix-blend-multiply" />
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="absolute bottom-8 left-8 right-8 glass p-6 rounded-2xl"
            >
              <p className="text-xl font-bold tracking-tight mb-2">Good for you.</p>
              <p className="font-medium text-sm">Clean, vegan, and cruelty-free. Always.</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Side Content */}
        <div className="flex flex-col space-y-12">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-6xl font-black tracking-tighter mb-6"
            >
              Nothing to hide. <br/> Everything to give.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="text-lg lg:text-xl text-gray-700 font-medium"
            >
              We packed our SPF with skincare heavyweights so you can skip the 10-step routine. It's protection that doubles as a treatment.
            </motion.p>
          </div>

          <div className="space-y-6">
            {ingredients.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.15 }}
                className="flex items-start space-x-6 group"
              >
                <div className={`p-4 rounded-2xl ${item.color} group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-sm`}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight mb-2">{item.title}</h3>
                  <p className="text-gray-700 font-medium leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}
