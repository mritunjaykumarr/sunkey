import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Sun, ShieldCheck, Droplet, Sparkles } from "lucide-react";

interface Step {
  id: number;
  title: string;
  subtitle: string;
  desc: string;
  icon: React.ReactNode;
  iconColor: string;
  bgColor: string;
}

const steps: Step[] = [
  {
    id: 1,
    title: "Sun Exposure ☀️",
    subtitle: "The Trigger Phase",
    desc: "Unprotected exposure to UVA/UVB rays instantly causes cellular inflammation, collagen breakdown, and moisture evaporation, leading to premature aging and dark spots.",
    icon: <Sun size={24} />,
    iconColor: "text-amber-500",
    bgColor: "bg-amber-50 border-amber-100",
  },
  {
    id: 2,
    title: "Protection 🛡️",
    subtitle: "The Shield Phase",
    desc: "Our non-nano mineral shield coats the skin surface. Invisible physical filters deflect harmful rays like a mirror, blocking 98% of UVB waves on contact.",
    icon: <ShieldCheck size={24} />,
    iconColor: "text-primary-coral",
    bgColor: "bg-rose-50 border-rose-100",
  },
  {
    id: 3,
    title: "Hydration 💧",
    subtitle: "The Lock Phase",
    desc: "Jeju plant extracts and tomato moisture boosters seep into the lipid barrier, replenishing water reservoirs and preventing sun-induced dryness or tight skin.",
    icon: <Droplet size={24} />,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-50 border-blue-100",
  },
  {
    id: 4,
    title: "Healthy Glow ✨",
    subtitle: "The Radiant Finish",
    desc: "The ultimate skin self-care payoff. You are left with a smooth, breathable, glassy finish that keeps you glowing, hydrated, and protected all day long.",
    icon: <Sparkles size={24} />,
    iconColor: "text-emerald-500",
    bgColor: "bg-emerald-50 border-emerald-100",
  }
];

export function ProductJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position within this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // Smooth out the scroll progress value
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001
  });

  // Calculate percentage height for the vertical progress bar
  const heightPercent = useTransform(scaleY, [0, 1], ["0%", "100%"]);

  return (
    <section 
      ref={containerRef} 
      id="journey" 
      className="py-28 bg-primary-cream relative overflow-hidden"
    >
      {/* Background Graphic Elements */}
      <div className="absolute top-1/3 left-5 w-40 h-40 bg-secondary-mint/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-5 w-48 h-48 bg-primary-peach/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] font-black uppercase tracking-widest text-primary-coral bg-primary-peach/20 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Skincare Science
          </span>
          <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.05]">
            How Sunkey Works.
          </h2>
          <p className="text-gray-700 font-semibold text-base md:text-lg mt-4 max-w-xl mx-auto">
            From exposure to glow—discover the interactive journey of what happens to your skin barrier when you shield with Sunkey.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto pt-4">
          
          {/* Vertical Central Line (Desktop) */}
          <div className="absolute left-[16px] md:left-1/2 top-0 bottom-0 w-[4px] bg-black/5 -translate-x-[2px] rounded-full z-0">
            {/* Scroll-Linked Fill Indicator */}
            <motion.div
              style={{ height: heightPercent }}
              className="absolute top-0 left-0 right-0 rounded-full bg-gradient-to-b from-primary-coral to-primary-yellow origin-top"
            />
          </div>

          {/* Steps List */}
          <div className="space-y-16 relative z-10">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={step.id} 
                  className={`flex flex-col md:flex-row items-stretch ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Left/Right Side empty spacing for desktop alignment */}
                  <div className="hidden md:block w-1/2" />

                  {/* Central Node Indicator */}
                  <div className="absolute left-[16px] md:left-1/2 -translate-x-1/2 flex items-center justify-center z-20">
                    <motion.div 
                      viewport={{ once: true }}
                      whileInView={{ scale: [0.8, 1.1, 1] }}
                      className="w-[36px] h-[36px] rounded-full bg-white border-4 border-foreground shadow-md flex items-center justify-center font-black text-xs text-foreground"
                    >
                      {step.id}
                    </motion.div>
                  </div>

                  {/* Step Card Content */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8 text-left">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ type: "spring", stiffness: 60, damping: 15 }}
                      className="glass-card p-6 md:p-8 rounded-[2rem] border border-white hover:shadow-2xl transition-all duration-300 relative group"
                    >
                      {/* Step Header */}
                      <div className="flex items-center space-x-4 mb-4">
                        <div className={`p-3 rounded-2xl border ${step.bgColor} ${step.iconColor} group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                          {step.icon}
                        </div>
                        <div>
                          <span className="text-[9px] font-black uppercase tracking-wider text-gray-400">
                            {step.subtitle}
                          </span>
                          <h3 className="text-xl font-black text-foreground tracking-tight leading-tight mt-0.5">
                            {step.title}
                          </h3>
                        </div>
                      </div>

                      {/* Step Description */}
                      <p className="text-xs font-semibold text-gray-600 leading-relaxed">
                        {step.desc}
                      </p>
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
