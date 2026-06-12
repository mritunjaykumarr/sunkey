import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Sunkey Glow Drops",
    type: "SPF 50 Serum",
    price: "$28",
    color: "bg-primary-yellow",
    image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=600&h=800",
  },
  {
    id: 2,
    name: "Barrier Bounce",
    type: "Daily Moisturizer",
    price: "$24",
    color: "bg-primary-peach",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=600&h=800",
  },
  {
    id: 3,
    name: "Jelly Cleanser",
    type: "Gentle Wash",
    price: "$18",
    color: "bg-secondary-mint",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=600&h=800",
  },
  {
    id: 4,
    name: "Cloud Screen",
    type: "Mineral SPF 30",
    price: "$32",
    color: "bg-secondary-sky",
    image: "https://images.unsplash.com/photo-1556228720-1c27befd5138?auto=format&fit=crop&q=80&w=600&h=800",
  }
];

export function ProductShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const xOffset = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <section ref={containerRef} id="bestsellers" className="py-32 bg-background overflow-hidden relative">
      <div className="container mx-auto px-6 lg:px-12 mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl lg:text-6xl font-black tracking-tighter"
          >
            Meet Your <br className="hidden md:block" /> New Obsession.
          </motion.h2>
        </div>
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center space-x-2 font-bold tracking-wide hover:text-primary-coral transition-colors group"
        >
          <span>Shop All Products</span>
          <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
        </motion.button>
      </div>

      <div className="w-full relative">
        {/* Horizontal Scrolling Track using Framer Motion Transform */}
        <motion.div
          style={{ x: xOffset }}
          className="flex gap-6 lg:gap-10 px-6 lg:px-12 w-[200vw] sm:w-[150vw] md:w-[120vw] lg:w-[100vw]"
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="relative w-[280px] sm:w-[320px] lg:w-[380px] shrink-0 group cursor-pointer perspective-[1000px]"
            >

              <div className={`rounded-[2rem] p-6 lg:p-8 flex flex-col h-[400px] lg:h-[480px] ${product.color} relative overflow-hidden transition-all duration-500`}>

                {/* Info */}
                <div className="relative z-20 flex justify-between items-start">
                  <div>
                    <h3 className="text-xl lg:text-2xl font-bold tracking-tight text-foreground">{product.name}</h3>
                    <p className="font-medium text-foreground/70">{product.type}</p>
                  </div>
                  <span className="bg-white/50 backdrop-blur-sm px-3 py-1 rounded-full font-bold text-sm">
                    {product.price}
                  </span>
                </div>

                {/* Image container */}
                <motion.div
                  className="absolute inset-0 top-20 flex justify-center items-center pointer-events-none"
                  whileHover={{ scale: 1.1, rotateZ: 5 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-[80%] h-[80%] object-contain drop-shadow-2xl"
                  />
                </motion.div>

                {/* Add to cart hover overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 translate-y-[120%] group-hover:translate-y-0 transition-transform duration-300 z-30">
                  <button className="w-full bg-foreground text-background py-4 rounded-xl font-bold tracking-wide flex items-center justify-center space-x-2 hover:bg-white hover:text-foreground transition-colors shadow-xl">
                    <Plus size={20} />
                    <span>Quick Add</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


