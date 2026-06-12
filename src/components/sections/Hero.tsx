import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { GShape } from "../ui/GShape";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const yProduct = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacityProduct = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Using a placeholder image for the product, simulating a premium 3D bottle
  const productImgUrl = "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800&h=1000";

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-12 lg:pt-32">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 bg-background pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px]">
          <GShape color="var(--primary-peach)" blur animate />
        </div>
        <div className="absolute bottom-[5%] right-[5%] w-[35vw] h-[35vw] max-w-[400px] max-h-[400px]">
          <GShape color="var(--primary-yellow)" blur animate />
        </div>
        <div className="absolute top-[40%] right-[20%] w-[20vw] h-[20vw] max-w-[250px] max-h-[250px] opacity-40">
          <GShape variant="outline" color="var(--primary-coral)" animate />
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div 
          style={{ y: yText }}
          className="flex flex-col items-start space-y-8"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center space-x-2 bg-white/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/50 shadow-sm"
          >
            <div className="flex -space-x-1">
              {[...Array(4)].map((_, i) => (
                <Star key={i} size={14} className="fill-primary-coral text-primary-coral" />
              ))}
              <Star size={14} className="fill-primary-coral/50 text-primary-coral" />
            </div>
            <span className="text-sm font-semibold tracking-wide uppercase">Loved by 10k+ Gen-Z</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-5xl lg:text-7xl xl:text-8xl font-black tracking-tighter leading-[0.95]"
          >
            SPF That <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-coral to-primary-peach">Hits Different.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg lg:text-xl text-gray-700 max-w-md font-medium leading-relaxed"
          >
            Zero white cast. Dewy finish. Skincare that actually loves your skin back. Glow hard and stay protected.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto"
          >
            <button className="bg-foreground text-background px-8 py-4 rounded-full font-bold tracking-wide flex items-center justify-center space-x-2 hover:scale-105 hover:bg-primary-coral transition-all duration-300 shadow-lg group">
              <span>Shop Now</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="glass text-foreground px-8 py-4 rounded-full font-bold tracking-wide flex items-center justify-center hover:bg-white/50 transition-all duration-300">
              Learn More
            </button>
          </motion.div>
        </motion.div>

        {/* Product Image */}
        <motion.div 
          style={{ y: yProduct, opacity: opacityProduct }}
          className="relative lg:h-[80vh] flex items-center justify-center perspective-[1000px]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: 15, rotateX: 10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0, rotateX: 0 }}
            transition={{ 
              type: "spring", 
              stiffness: 50, 
              damping: 20, 
              delay: 0.3 
            }}
            whileHover={{ 
              scale: 1.05, 
              rotateY: -5,
              rotateX: 5,
              transition: { duration: 0.4 } 
            }}
            className="relative z-10 w-full max-w-[400px] aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-primary-coral/20"
          >
            {/* The actual product image */}
            <img 
              src={productImgUrl} 
              alt="Sunkey SPF Product" 
              className="w-full h-full object-cover object-center"
            />
            {/* Glass overlay highlight */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/30 mix-blend-overlay pointer-events-none"></div>
            
            {/* Floating badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-12 glass bg-white/80 px-4 py-2 rounded-2xl shadow-xl transform rotate-12"
            >
              <span className="font-bold text-sm">✨ Best Seller</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Scroll</span>
        <div className="w-[1px] h-12 bg-gray-300 relative overflow-hidden">
          <motion.div 
            animate={{ top: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 w-full h-1/2 bg-foreground"
          />
        </div>
      </motion.div>
    </section>
  );
}
