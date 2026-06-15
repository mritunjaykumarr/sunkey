import { motion } from "framer-motion";
import { Check, X, Shield, Sparkles, AlertCircle } from "lucide-react";

interface ComparisonRow {
  feature: string;
  sunkey: string;
  others: string;
  icon: React.ReactNode;
}

const comparisons: ComparisonRow[] = [
  {
    feature: "White Cast Formula",
    sunkey: "100% Invisible. Absolutely zero chalky cast on any skin tone.",
    others: "Heavy, paste-like layer that leaves a purple or grey chalky residue.",
    icon: <Sparkles size={16} className="text-primary-coral" />,
  },
  {
    feature: "Skin Active Infusion",
    sunkey: "Loaded with Jeju extracts & lycopene-rich tomato antioxidants.",
    others: "Basic synthetic UV block filters without skin-repairing actives.",
    icon: <Shield size={16} className="text-primary-coral" />,
  },
  {
    feature: "The Finish Feeling",
    sunkey: "Ultra-lightweight, dewy hydration that doubles as a makeup primer.",
    others: "Sticky, heavy, sweat-trapping barrier that feels like grease.",
    icon: <Sparkles size={16} className="text-primary-coral" />,
  },
  {
    feature: "Aroma Scent Profile",
    sunkey: "Natural, subtle botanical scent derived from island botanicals.",
    others: "Pungent, chemical, eye-watering artificial fragrance blends.",
    icon: <AlertCircle size={16} className="text-primary-coral" />,
  }
];

export function WhyChoose() {
  return (
    <section className="py-28 bg-primary-cream relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[10%] left-[-15%] w-[45vw] h-[45vw] opacity-25 z-0">
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full bg-primary-yellow/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] font-black uppercase tracking-widest text-primary-coral bg-primary-peach/20 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Pure Comparison
          </span>
          <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.05]">
            Why Choose Sunkey.
          </h2>
          <p className="text-gray-700 font-semibold text-base md:text-lg mt-4 max-w-xl mx-auto">
            Traditional sunscreens shield but suffocate your skin. Sunkey reimagines SPF as an active skincare step.
          </p>
        </div>

        {/* Side-by-Side Column Cards (Highly visual Gen-Z DTC aesthetic) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          
          {/* Sunkey Column (Glow & Glass Highlighted Card) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.01 }}
            className="rounded-[3rem] p-1.5 bg-gradient-to-br from-primary-coral via-accent-pink to-primary-yellow shadow-2xl relative flex flex-col justify-between"
          >
            <div className="bg-white/95 rounded-[2.8rem] p-8 flex-grow flex flex-col justify-between">
              <div>
                {/* Card Title */}
                <div className="flex justify-between items-center mb-8 border-b border-black/5 pb-6">
                  <div>
                    <span className="text-[10px] font-black text-primary-coral uppercase tracking-widest">Our Standard</span>
                    <h3 className="text-3xl font-black tracking-tight text-foreground mt-0.5">Sunkey Skin</h3>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-primary-peach/10 flex items-center justify-center text-primary-coral">
                    <Sparkles size={22} className="fill-primary-coral/25" />
                  </div>
                </div>

                {/* Rows */}
                <div className="space-y-6">
                  {comparisons.map((row, i) => (
                    <div key={i} className="flex items-start space-x-4">
                      <motion.div 
                        whileInView={{ scale: [0.6, 1.2, 1] }}
                        viewport={{ once: true }}
                        className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mt-1 shrink-0"
                      >
                        <Check size={13} className="stroke-[3]" />
                      </motion.div>
                      <div className="text-left">
                        <p className="text-xs font-black text-foreground uppercase tracking-wide mb-1 flex items-center gap-1.5">
                          {row.icon}
                          {row.feature}
                        </p>
                        <p className="text-xs font-semibold text-gray-600 leading-relaxed">
                          {row.sunkey}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-black/5 flex justify-between items-center">
                <span className="text-xs font-black uppercase text-primary-coral tracking-widest">Dewy & Cast-Free</span>
                <span className="text-[10px] font-black uppercase text-foreground bg-primary-yellow px-3 py-1.5 rounded-full">
                  100% Vegan
                </span>
              </div>
            </div>
          </motion.div>

          {/* Traditional Sunscreens Column (Faded Glass Dark Card) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-[3rem] p-1.5 bg-black/5 relative flex flex-col justify-between"
          >
            <div className="glass-card rounded-[2.8rem] p-8 flex-grow flex flex-col justify-between">
              <div>
                {/* Card Title */}
                <div className="flex justify-between items-center mb-8 border-b border-black/5 pb-6">
                  <div>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Other Standards</span>
                    <h3 className="text-3xl font-black tracking-tight text-gray-500 mt-0.5">Generic SPF</h3>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                    <X size={22} />
                  </div>
                </div>

                {/* Rows */}
                <div className="space-y-6">
                  {comparisons.map((row, i) => (
                    <div key={i} className="flex items-start space-x-4 opacity-75">
                      <div className="w-6 h-6 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 mt-1 shrink-0">
                        <X size={12} className="stroke-[2.5]" />
                      </div>
                      <div className="text-left">
                        <p className="text-xs font-black text-gray-500 uppercase tracking-wide mb-1">
                          {row.feature}
                        </p>
                        <p className="text-xs font-semibold text-gray-500 leading-relaxed">
                          {row.others}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-black/5 flex justify-between items-center text-xs font-black text-gray-400">
                <span>Heavy & Greasy</span>
                <span>Synthetics</span>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
