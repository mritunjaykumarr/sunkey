import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircle, Award, Heart, ShoppingBag } from "lucide-react";

interface Stat {
  id: number;
  label: string;
  targetValue: number;
  suffix: string;
  desc: string;
  icon: React.ReactNode;
}

const stats: Stat[] = [
  {
    id: 1,
    label: "Glow Club Members",
    targetValue: 120,
    suffix: "K+",
    desc: "Active skincare enthusiasts sharing their daily routines.",
    icon: <Heart size={20} className="text-rose-500 fill-rose-500/20" />,
  },
  {
    id: 2,
    label: "Sunkey Bottles Sold",
    targetValue: 450,
    suffix: "K+",
    desc: "Shipped across the globe for cast-free sun protection.",
    icon: <ShoppingBag size={20} className="text-amber-500" />,
  },
  {
    id: 3,
    label: "Verified 5-Star Love",
    targetValue: 18,
    suffix: "K+",
    desc: "Reviews praising the signature non-sticky dewy finish.",
    icon: <MessageCircle size={20} className="text-primary-coral" />,
  },
  {
    id: 4,
    label: "Satisfaction Rate",
    targetValue: 99.4,
    suffix: "%",
    desc: "Aesthetic protection that loves your skin back.",
    icon: <Award size={20} className="text-emerald-500" />,
  }
];

function CounterNumber({ target, suffix }: { target: number; suffix: string }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000; // ms
    const isFloat = !Number.isInteger(target);
    const steps = 60;
    const increment = target / steps;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      start += increment;
      if (currentStep >= steps) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(isFloat ? Math.round(start * 10) / 10 : Math.round(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target, isInView]);

  return <span ref={ref}>{value}{suffix}</span>;
}

export function TrendingStats() {
  return (
    <section className="py-28 bg-foreground text-background relative overflow-hidden">
      {/* Dynamic colorful blur in background */}
      <div className="absolute top-[30%] left-[20%] w-[35vw] h-[35vw] rounded-full bg-primary-coral/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-primary-yellow/5 blur-3xl pointer-events-none" />

      {/* Floating Badges */}
      <div className="absolute top-12 left-10 hidden lg:block opacity-40">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="border border-white/20 rounded-full w-24 h-24 flex items-center justify-center p-2 text-center text-[10px] font-black uppercase tracking-widest text-white/50"
        >
          ★ Viral on tiktok ★
        </motion.div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full mb-4"
          >
            <span className="text-xs font-black uppercase tracking-widest text-primary-yellow">
              THE VIRAL GLOW
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-7xl font-black tracking-tight text-white leading-[1.05]"
          >
            Why Everyone Is <br /> Talking About Sunkey.
          </motion.h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="bg-white/5 backdrop-blur-md rounded-[2.5rem] border border-white/10 p-8 flex flex-col justify-between h-[230px] hover:bg-white/10 hover:border-white/20 transition-all duration-300 relative group"
            >
              {/* Icon */}
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                  {stat.icon}
                </div>
                <span className="text-[10px] font-black text-white/20 tracking-wider">0{stat.id}</span>
              </div>

              {/* Number and details */}
              <div className="text-left mt-6">
                <div className="text-4xl xl:text-5xl font-black text-white tracking-tight">
                  <CounterNumber target={stat.targetValue} suffix={stat.suffix} />
                </div>
                <p className="font-extrabold text-sm text-primary-peach mt-2 tracking-tight">
                  {stat.label}
                </p>
                <p className="text-xs text-white/50 mt-1 font-semibold leading-relaxed">
                  {stat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
