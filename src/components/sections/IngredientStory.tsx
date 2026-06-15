import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Flame, Shield, ArrowUpRight, Check } from "lucide-react";

interface Ingredient {
  id: number;
  title: string;
  source: string;
  concentration: string;
  desc: string;
  longDesc: string;
  icon: React.ReactNode;
  color: string;
  themeColor: string;
  image: string;
  benefits: string[];
}

const ingredients: Ingredient[] = [
  {
    id: 1,
    title: "Jeju Extract",
    source: "Sourced from volcanic islands",
    concentration: "3.5% Pure Active",
    desc: "Sourced straight from volcanic soils to calm your barrier and reduce redness.",
    longDesc: "Ethically harvested from Jeju Island's volcanic mineral-rich soil, this active extract is loaded with antioxidants. It rapidly calms irritation, neutralizes environmental stressors, and maintains skin elasticity under harsh sunlight.",
    icon: <Leaf size={24} />,
    color: "bg-secondary-mint/15 text-emerald-600 border-secondary-mint/30",
    themeColor: "var(--color-secondary-mint)",
    image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&q=80&w=800",
    benefits: ["Soothes sunburns & heat spikes", "Reduces skin inflammation by 42%", "Strengthens cellular lipid layers"],
  },
  {
    id: 2,
    title: "Tomato Extract",
    source: "Nature's high-potency glow",
    concentration: "2.0% Soluble Lycopene",
    desc: "Nature's glow-up. Packed with lycopene to fight free radicals and brighten.",
    longDesc: "Lycopene-rich tomato pulp extract acts as a natural sun booster. It shields cellular DNA from UVA damage, naturally brightens hyperpigmentation, and promotes an even, glowing skin tone without chemical bleaching agents.",
    icon: <Flame size={24} />,
    color: "bg-primary-coral/10 text-primary-coral border-primary-coral/25",
    themeColor: "var(--color-primary-coral)",
    image: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=800",
    benefits: ["Fights radical pollution damages", "Improves skin luminosity", "Inhibits UV-induced redness"],
  },
  {
    id: 3,
    title: "Mineral Shield",
    source: "Non-nano zinc oxide protection",
    concentration: "15% Dispersion",
    desc: "100% invisible zinc oxide. No chalky cast, just pure protection.",
    longDesc: "A premium, non-nano physical filter dispersion that floats invisibly on the skin surface. It deflects UV rays like a mirror, remains entirely weightless, and doesn't clog pores, making it ideal for acne-prone skin.",
    icon: <Shield size={24} />,
    color: "bg-primary-yellow/15 text-yellow-600 border-primary-yellow/30",
    themeColor: "var(--color-primary-yellow)",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    benefits: ["Zero white cast on any skin tone", "SPF 50+ / PA++++ Certified", "Non-comedogenic & pregnancy safe"],
  }
];

export function IngredientStory() {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const active = ingredients[selectedIdx];

  return (
    <section id="ingredients" className="py-28 bg-background relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[20%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-primary-yellow/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-primary-peach/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="max-w-2xl mb-16 text-left">
          <span className="text-[10px] font-black uppercase tracking-widest text-primary-coral bg-primary-peach/20 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Pure & Proven Actives
          </span>
          <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.05]">
            Nothing to hide.<br />Everything to give.
          </h2>
          <p className="text-gray-700 font-semibold text-base md:text-lg mt-4 leading-relaxed">
            We packed our SPF with skincare heavyweights so you can skip the complex 10-step routine. Meet the high-potency ingredients powering your daily glow.
          </p>
        </div>

        {/* Interactive Discovery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">

          {/* Left Side: Active Selection Cards */}
          <div className="lg:col-span-5 flex flex-col space-y-4 justify-center">
            {ingredients.map((item, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedIdx(idx)}
                  className={`text-left p-6 rounded-[2rem] border transition-all duration-300 relative overflow-hidden flex items-start space-x-5 cursor-pointer ${isSelected
                      ? "bg-white border-white shadow-xl shadow-primary-coral/5 scale-[1.02]"
                      : "bg-white/45 hover:bg-white/70 border-white/50"
                    }`}
                >
                  {/* Selected Indicator */}
                  {isSelected && (
                    <motion.div
                      layoutId="activeIngredientBorder"
                      className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-primary-coral to-accent-pink"
                    />
                  )}

                  <div className={`p-3.5 rounded-2xl border ${item.color}`}>
                    {item.icon}
                  </div>
                  <div className="flex-grow">
                    <span className="text-[9px] font-black tracking-wider uppercase text-gray-400">
                      {item.concentration}
                    </span>
                    <h3 className="text-xl font-black text-foreground tracking-tight mt-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className={`transition-transform duration-300 shrink-0 ${isSelected ? "text-primary-coral translate-x-0.5 -translate-y-0.5" : "text-gray-300"
                      }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Side: Deep Dive Details Canvas */}
          <div className="lg:col-span-7 flex">
            <div className="w-full bg-white/50 backdrop-blur-md rounded-[3rem] border border-white/60 p-6 md:p-10 flex flex-col md:flex-row gap-8 shadow-xl">

              {/* Image box with transition */}
              <div className="w-full md:w-[45%] aspect-square md:aspect-auto md:h-full rounded-[2rem] overflow-hidden relative border border-white">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active.id}
                    src={active.image}
                    alt={active.title}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-4 left-4 text-[10px] font-black uppercase text-white tracking-widest bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full">
                  Texture Preview
                </span>
              </div>

              {/* Text Area */}

              <div className="flex-grow flex flex-col justify-between text-left">
                <div>
                  <span className="text-[9px] font-black uppercase tracking-wider text-primary-coral">
                    {active.source}
                  </span>
                  <h3 className="text-3xl font-black tracking-tight text-foreground mt-1 mb-3">
                    {active.title}
                  </h3>
                  <p className="text-xs font-semibold text-gray-600 leading-relaxed mb-6">
                    {active.longDesc}
                  </p>

                  <div className="space-y-3">
                    <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">Clinical Efficacy</p>
                    {active.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-start space-x-2">
                        <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mt-0.5 shrink-0">
                          <Check size={11} className="stroke-[3]" />
                        </div>
                        <span className="text-xs font-bold text-gray-700 leading-tight">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8 border-t border-black/5 mt-6 flex justify-between items-center text-xs">
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-wider text-gray-400 block">Potency Factor</span>
                    <span className="font-extrabold text-foreground">{active.concentration}</span>
                  </div>
                  <span className="font-black text-primary-coral bg-primary-peach/10 px-3 py-1.5 rounded-full">
                    Sustainably Sourced
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
