import { useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, Shield, Sun } from "lucide-react";
import { GShape } from "../ui/GShape";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax mouse movements
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 45, damping: 15 });
  const springY = useSpring(mouseY, { stiffness: 45, damping: 15 });

  // Transform outputs for elements
  const bottleX = useTransform(springX, (value) => value * 1.5);
  const bottleY = useTransform(springY, (value) => value * 1.5 - 10); // slightly higher floating offset
  const shapeX = useTransform(springX, (value) => value * -0.8);
  const shapeY = useTransform(springY, (value) => value * -0.8);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.05;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.05;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 lg:pt-32"
    >
      {/* Animated Gradient Background and floating shapes */}
      <div className="absolute inset-0 z-0 bg-background pointer-events-none">
        {/* Soft Radial Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-primary-yellow/20 blur-3xl animate-gradient-bg" />
        <div className="absolute bottom-[10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary-peach/30 blur-3xl animate-gradient-bg" />
        <div className="absolute top-[30%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-secondary-lavender/20 blur-3xl" />

        {/* Ambient Moving Particles */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-primary-coral/40"
              style={{
                top: `${20 + i * 12}%`,
                left: `${15 + (i * 18) % 70}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.7, 0.3],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Side: Copy & Benefits */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-8 text-left">
          
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/80 shadow-sm"
          >
            <Sparkles size={14} className="text-primary-coral fill-primary-coral/20 animate-pulse" />
            <span className="text-xs font-black uppercase tracking-wider text-foreground">
              Skincare Meets Sun Protection
            </span>
          </motion.div>

          {/* Heading */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl xl:text-8xl font-black tracking-tight leading-[0.9] text-foreground">
              Glow Without <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-coral via-accent-pink to-primary-yellow">
                Limits. ☀️
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-700 font-medium max-w-lg leading-relaxed pt-2">
              Zero white cast. Total hydration. A weightless, dewy defense system that double-duties as your everyday makeup primer.
            </p>
          </div>

          {/* Benefits Grid */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg pt-2"
          >
            <div className="flex items-center space-x-3 bg-white/40 backdrop-blur-sm p-3 rounded-2xl border border-white/60">
              <div className="w-8 h-8 rounded-full bg-primary-yellow/20 flex items-center justify-center text-primary-coral">
                <Sun size={18} />
              </div>
              <span className="font-bold text-sm text-foreground">SPF 50+ UVA/UVB Guard</span>
            </div>
            <div className="flex items-center space-x-3 bg-white/40 backdrop-blur-sm p-3 rounded-2xl border border-white/60">
              <div className="w-8 h-8 rounded-full bg-secondary-mint/30 flex items-center justify-center text-emerald-600">
                <Shield size={16} />
              </div>
              <span className="font-bold text-sm text-foreground">Barrier Protecting Actives</span>
            </div>
          </motion.div>

          {/* Action CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2"
          >
            <button
              onClick={() => {
                document.getElementById("bestsellers")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="magnetic-btn bg-foreground text-background px-8 py-4.5 rounded-full font-extrabold tracking-wide flex items-center justify-center space-x-3 hover:bg-primary-coral transition-colors duration-300 shadow-xl shadow-foreground/10 group cursor-pointer"
            >
              <span>Get Glowing Now</span>
              <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
            </button>
            <button
              onClick={() => {
                document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="magnetic-btn glass text-foreground px-8 py-4.5 rounded-full font-extrabold tracking-wide flex items-center justify-center hover:bg-white/70 transition-colors duration-300 cursor-pointer"
            >
              How it works
            </button>
          </motion.div>

        </div>

        {/* Right Side: Interactive Skincare Model & Floating Product */}
        <div className="lg:col-span-5 relative flex items-center justify-center h-[55vh] lg:h-[75vh] w-full mt-8 lg:mt-0">
          
          {/* Background Morphing G-Shape */}
          <motion.div
            style={{ x: shapeX, y: shapeY }}
            className="absolute top-4 left-4 w-[75%] h-[75%] max-w-[360px] opacity-40 z-0"
          >
            <GShape variant="gradient" animate />
          </motion.div>
          
          {/* Skincare Model Portrait Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 60, damping: 20, delay: 0.2 }}
            className="relative w-[85%] max-w-[340px] aspect-[4/5] rounded-[3.5rem] overflow-hidden border-4 border-white shadow-2xl z-10 group"
          >
            <img
              src="/hero_model.png"
              alt="Skincare Routine Glow Model"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {/* Soft Warm Sunlight Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-peach/20 via-transparent to-primary-yellow/20 mix-blend-screen pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

            {/* Glowing Flare Effect */}
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-primary-yellow/30 rounded-full blur-2xl pointer-events-none" />
          </motion.div>

          {/* Floating Product Bottle (Parallax Foreground) */}
          <motion.div
            style={{ x: bottleX, y: bottleY }}
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 50, damping: 15, delay: 0.4 }}
            className="absolute bottom-4 right-[5%] w-[45%] max-w-[190px] aspect-[2/3] z-20"
          >
            <div className="relative w-full h-full p-2 bg-white/20 backdrop-blur-md rounded-[2.5rem] border border-white/40 shadow-2xl shadow-primary-coral/10 hover:scale-105 transition-transform duration-300">
              <img
                src="/sunkey_bottle.png"
                alt="Sunkey Glow Drops Bottle"
                className="w-full h-full object-contain drop-shadow-[0_20px_25px_rgba(255,127,80,0.15)] select-none"
              />
            </div>
            
            {/* Sunlight Glare overlay badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-3 -right-3 bg-white/95 border border-primary-yellow px-3 py-1.5 rounded-full shadow-lg transform rotate-6 scale-95"
            >
              <span className="font-black text-[10px] tracking-widest text-primary-coral uppercase">
                SPF 50+
              </span>
            </motion.div>
          </motion.div>

          {/* Floating Badge (Left Side) */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 -left-2 glass bg-white/95 px-4 py-2 rounded-2xl shadow-xl z-20 transform -rotate-6 hidden sm:block border border-white/80"
          >
            <span className="font-extrabold text-xs text-foreground flex items-center gap-1.5">
              ✨ Best Dewy Finish
            </span>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
