import { motion } from "framer-motion";
import { Star, Smile } from "lucide-react";

const reviews = [
  { id: 1, text: "Literally the only SPF that doesn't break me out.", author: "@skingirl", rating: 5 },
  { id: 2, text: "The glow is UNREAL. I skip foundation now.", author: "@jessicaglows", rating: 5 },
  { id: 3, text: "Holy grail product. Will repurchase forever.", author: "@spfobsessed", rating: 5 },
  { id: 4, text: "Feels like nothing on the skin. 10/10.", author: "@minimalistbabe", rating: 5 },
  { id: 5, text: "Obsessed with the packaging and the formula.", author: "@chloe.skincare", rating: 5 },
];

export function SocialProof() {
  return (
    <section className="py-24 bg-foreground text-background overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full mb-6"
        >
          <Smile size={16} />
          <span className="text-sm font-bold tracking-widest uppercase">@sunkeyskin</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl lg:text-6xl font-black tracking-tighter"
        >
          Don't just take our word for it.
        </motion.h2>
      </div>

      {/* Infinite Marquee */}
      <div className="relative w-full flex overflow-hidden">
        {/* We use two identical divs for seamless looping */}
        {[...Array(2)].map((_, idx) => (
          <motion.div
            key={idx}
            className="flex space-x-6 px-3 shrink-0"
            animate={{ x: ["0%", "-100%"] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {reviews.map((review) => (
              <div
                key={review.id}
                className="w-[300px] sm:w-[400px] glass-dark p-8 rounded-3xl border border-white/10 hover:bg-white/5 transition-colors group cursor-default"
              >
                <div className="flex space-x-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-primary-yellow text-primary-yellow" />
                  ))}
                </div>
                <p className="text-xl font-medium tracking-tight mb-6 leading-relaxed">"{review.text}"</p>
                <p className="font-bold text-white/50">{review.author}</p>
              </div>
            ))}
          </motion.div>
        ))}

        {/* Gradient fades for edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-foreground to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-foreground to-transparent pointer-events-none" />
      </div>
    </section>
  );
}


