import { motion } from "framer-motion";
import { Star, Flame } from "lucide-react";

const InstagramIcon = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

interface Review {
  id: number;
  text: string;
  author: string;
  rating: number;
}

interface CreatorCard {
  id: number;
  handle: string;
  followers: string;
  quote: string;
  image: string;
  tag: string;
}

const reviewsRow1: Review[] = [
  { id: 1, text: "Literally the only SPF that doesn't break me out. Period.", author: "@skingirl_lucy", rating: 5 },
  { id: 2, text: "The glow is UNREAL. I skip foundation entirely now.", author: "@jessicaglows", rating: 5 },
  { id: 3, text: "Holy grail status. Will repurchase this forever.", author: "@spfobsessed", rating: 5 },
  { id: 4, text: "Feels like absolute water on the skin. 10/10.", author: "@minimalistbabe", rating: 5 },
];

const reviewsRow2: Review[] = [
  { id: 5, text: "Obsessed with the packaging and the Jeju formula.", author: "@chloe.skincare", rating: 5 },
  { id: 6, text: "Zero white cast on my dark skin! Absolute gamechanger.", author: "@maya_radiance", rating: 5 },
  { id: 7, text: "Dewy, lightweight, smells amazing, works like a dream.", author: "@glow.with.lia", rating: 5 },
  { id: 8, text: "Perfect makeup base. Keeps my base clean and dewy.", author: "@makeupby_sam", rating: 5 },
];

const creators: CreatorCard[] = [
  {
    id: 1,
    handle: "@skinglow_chloe",
    followers: "42K followers",
    quote: "My morning glow is sponsored by Sunkey. Absolutely zero stickiness. ☀️",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600",
    tag: "Skincare Creator",
  },
  {
    id: 2,
    handle: "@glow_danielle",
    followers: "128K followers",
    quote: "I've replaced 3 steps of my morning routine with this single bottle. Dewy SPF perfection.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600",
    tag: "Esthetician",
  },
  {
    id: 3,
    handle: "@radiant_sophie",
    followers: "85K followers",
    quote: "Sunkey drops blend like absolute butter. Best SPF formulation in the market right now.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600",
    tag: "Beauty Vlogger",
  }
];

export function SocialProof() {
  return (
    <section className="py-28 bg-foreground text-background overflow-hidden relative">
      
      {/* Background Decor */}
      <div className="absolute top-[10%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-primary-coral/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[30vw] h-[30vw] rounded-full bg-primary-yellow/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 mb-20 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full mb-6 border border-white/15"
        >
          <InstagramIcon size={14} className="text-primary-peach" />
          <span className="text-xs font-black tracking-widest uppercase text-primary-peach">@sunkeyskin</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl lg:text-7xl font-black tracking-tight text-white leading-[1.05]"
        >
          Don't just take <br /> our word for it.
        </motion.h2>
      </div>

      {/* Double Row Infinite Marquee */}
      <div className="relative w-full flex flex-col space-y-6 overflow-hidden z-10">
        
        {/* Row 1 (Scrolling Left) */}
        <div className="flex w-[200%] sm:w-[150%] md:w-[120%] lg:w-[100%]">
          {[...Array(2)].map((_, idx) => (
            <motion.div
              key={idx}
              className="flex space-x-6 px-3 shrink-0"
              animate={{ x: ["0%", "-100%"] }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {reviewsRow1.map((review) => (
                <div
                  key={review.id}
                  className="w-[300px] sm:w-[360px] bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 hover:bg-white/10 transition-colors group cursor-default"
                >
                  <div className="flex space-x-1 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-primary-yellow text-primary-yellow" />
                    ))}
                  </div>
                  <p className="text-sm font-bold tracking-tight text-white/90 leading-relaxed mb-4">
                    "{review.text}"
                  </p>
                  <p className="font-black text-xs text-primary-peach">{review.author}</p>
                </div>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Row 2 (Scrolling Right) */}
        <div className="flex w-[200%] sm:w-[150%] md:w-[120%] lg:w-[100%]">
          {[...Array(2)].map((_, idx) => (
            <motion.div
              key={idx}
              className="flex space-x-6 px-3 shrink-0"
              animate={{ x: ["-100%", "0%"] }}
              transition={{
                duration: 28,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {reviewsRow2.map((review) => (
                <div
                  key={review.id}
                  className="w-[300px] sm:w-[360px] bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 hover:bg-white/10 transition-colors group cursor-default"
                >
                  <div className="flex space-x-1 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-primary-yellow text-primary-yellow" />
                    ))}
                  </div>
                  <p className="text-sm font-bold tracking-tight text-white/90 leading-relaxed mb-4">
                    "{review.text}"
                  </p>
                  <p className="font-black text-xs text-primary-peach">{review.author}</p>
                </div>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Gradient fades for edges */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-foreground via-foreground/50 to-transparent pointer-events-none z-20" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-foreground via-foreground/50 to-transparent pointer-events-none z-20" />
      </div>

      {/* Pinterest/Instagram Aesthetic Creator Grid */}
      <div className="container mx-auto px-6 lg:px-12 mt-20 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-left mb-10">
            <span className="text-[10px] font-black uppercase tracking-widest text-primary-yellow bg-white/10 px-3 py-1.5 rounded-full inline-block">
              Creator Spotlight
            </span>
            <h3 className="text-2xl font-black text-white tracking-tight mt-2">
              Loved by skincare creators
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {creators.map((creator, i) => (
              <motion.div
                key={creator.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden p-3 flex flex-col justify-between shadow-xl"
              >
                {/* Image */}
                <div className="w-full aspect-[4/5] rounded-[2rem] overflow-hidden relative border border-white/5">
                  <img
                    src={creator.image}
                    alt={creator.handle}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-foreground/75 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black uppercase text-white tracking-wider">
                    {creator.tag}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-primary-coral text-white w-9 h-9 rounded-full flex items-center justify-center shadow-lg">
                    <Flame size={16} className="fill-white" />
                  </div>
                </div>

                {/* Info details */}
                <div className="p-4 text-left">
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-black text-sm text-white">{creator.handle}</p>
                    <span className="text-[9px] font-extrabold text-white/40">{creator.followers}</span>
                  </div>
                  <p className="text-xs font-semibold text-white/70 leading-relaxed">
                    "{creator.quote}"
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
