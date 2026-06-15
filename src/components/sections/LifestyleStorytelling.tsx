import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plane, Compass, Laptop, BookOpen, Coffee, Sun, ChevronRight, ChevronLeft } from "lucide-react";

interface Scene {
  id: number;
  moment: string;
  headline: string;
  desc: string;
  image: string;
  icon: React.ReactNode;
  bgGradient: string;
  badge: string;
}

const scenes: Scene[] = [
  {
    id: 1,
    moment: "Beach Day",
    badge: "Sweat & Water Resistant",
    headline: "Protect against salt & sun 🌊",
    desc: "Non-greasy, water-resistant defense that holds up through waves, wind, and sand. Keep that dewy glow without any sticky feel.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800",
    icon: <Sun size={18} />,
    bgGradient: "from-primary-coral/20 via-primary-peach/15 to-primary-cream",
  },
  {
    id: 2,
    moment: "Cafe Dates",
    badge: "Dewy Make-Up Base",
    headline: "The ultimate hydration base ☕",
    desc: "Lightweight moisture that preps your face like a primer. Gives you that glassy, lit-from-within look for perfect cafe selfies.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800",
    icon: <Coffee size={18} />,
    bgGradient: "from-secondary-mint/20 via-primary-cream to-secondary-sky/15",
  },
  {
    id: 3,
    moment: "College Life",
    badge: "Zero Cast, Zero Fuss",
    headline: "Fast absorbed for morning rush 🎒",
    desc: "No white cast, absorbs in 10 seconds. Slap it on before early morning classes and run out the door looking fresh and matte.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800",
    icon: <BookOpen size={18} />,
    bgGradient: "from-primary-peach/20 via-secondary-lavender/15 to-primary-cream",
  },
  {
    id: 4,
    moment: "Office Desk",
    badge: "HEV Blue Light Shield",
    headline: "Deflect screen radiation 💻",
    desc: "Protected inside and out. Sunkey fights digital blue light stress while locking in moisture under dry air conditioning.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    icon: <Laptop size={18} />,
    bgGradient: "from-secondary-sky/20 via-secondary-lavender/15 to-primary-cream",
  },
  {
    id: 5,
    moment: "Vacay Travel",
    badge: "Travel-Friendly Size",
    headline: "Your sunny getaway partner ✈️",
    desc: "Fits perfectly in your carry-on or pocket. Sun protection that keeps your skin hydrated from cabin pressure to tropical humidity.",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=800",
    icon: <Plane size={18} />,
    bgGradient: "from-primary-yellow/20 via-primary-peach/15 to-primary-cream",
  }
];

export function LifestyleStorytelling() {
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const nextScene = () => {
    setActiveIdx((prev) => (prev + 1) % scenes.length);
  };

  const prevScene = () => {
    setActiveIdx((prev) => (prev - 1 + scenes.length) % scenes.length);
  };

  const active = scenes[activeIdx];

  return (
    <section 
      ref={containerRef} 
      className={`py-28 transition-all duration-700 bg-gradient-to-br ${active.bgGradient} relative overflow-hidden`}
    >
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-7xl font-black tracking-tight text-foreground leading-[1.05]"
          >
            Made For Every <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-coral via-accent-pink to-primary-yellow animate-gradient">
              Sunny Day ☀️
            </span>
          </motion.h2>
          <p className="text-gray-700 font-semibold text-base md:text-lg mt-4 max-w-xl mx-auto">
            Skincare is a lifestyle, not a chore. Wherever you go, whatever your day holds, Sunkey fits in seamlessly to keep your skin glowing.
          </p>
        </div>

        {/* Scene Canvas Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          
          {/* Left Column: Interactive Story Info */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-8 text-left order-2 lg:order-1">
            <div className="space-y-6">
              {/* Scene Indicators Tabs */}
              <div className="flex flex-wrap gap-2.5">
                {scenes.map((scene, index) => {
                  const isActive = index === activeIdx;
                  return (
                    <button
                      key={scene.id}
                      onClick={() => setActiveIdx(index)}
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                        isActive
                          ? "bg-foreground text-background shadow-md"
                          : "bg-white/40 hover:bg-white/70 border border-white/40 text-foreground"
                      }`}
                    >
                      {scene.icon}
                      <span>{scene.moment}</span>
                    </button>
                  );
                })}
              </div>

              {/* Headline & Description details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-4 pt-4"
                >
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary-coral bg-primary-peach/20 px-3.5 py-1.5 rounded-full inline-block">
                    {active.badge}
                  </span>
                  <h3 className="text-3xl lg:text-4xl font-black tracking-tight text-foreground leading-tight">
                    {active.headline}
                  </h3>
                  <p className="text-gray-600 font-semibold text-sm leading-relaxed">
                    {active.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Manual Slider Arrows */}
            <div className="flex items-center space-x-4 pt-4">
              <button
                onClick={prevScene}
                className="w-12 h-12 rounded-full bg-white/60 border border-white/80 hover:bg-white flex items-center justify-center text-foreground hover:text-primary-coral transition-colors shadow-sm cursor-pointer"
                aria-label="Previous scene"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextScene}
                className="w-12 h-12 rounded-full bg-white/60 border border-white/80 hover:bg-white flex items-center justify-center text-foreground hover:text-primary-coral transition-colors shadow-sm cursor-pointer"
                aria-label="Next scene"
              >
                <ChevronRight size={20} />
              </button>
              <span className="text-xs font-black text-gray-500 uppercase tracking-widest">
                0{activeIdx + 1} / 0{scenes.length}
              </span>
            </div>
          </div>

          {/* Right Column: High Quality Styled Image Frame */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-[2.8rem] overflow-hidden p-2.5 bg-white/40 border border-white/60 shadow-2xl">
              <div className="w-full h-full rounded-[2.2rem] overflow-hidden relative">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active.id}
                    src={active.image}
                    alt={active.moment}
                    initial={{ opacity: 0, scale: 1.05, rotate: 1 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.95, rotate: -1 }}
                    transition={{ duration: 0.45 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                {/* Visual Glass Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                
                {/* Small overlay floating details */}
                <div className="absolute bottom-6 left-6 text-left text-white">
                  <p className="text-[10px] font-black uppercase tracking-widest text-primary-yellow flex items-center gap-1.5">
                    <Compass size={12} /> sunkey skin protection
                  </p>
                  <p className="font-extrabold text-lg mt-0.5 tracking-tight">{active.moment}</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
