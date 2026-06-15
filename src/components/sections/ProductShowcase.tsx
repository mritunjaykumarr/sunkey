import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ShoppingCart, Plus, Check, Star, X } from "lucide-react";

interface Product {
  id: number;
  name: string;
  type: string;
  price: string;
  rating: number;
  reviewsCount: number;
  tag?: string;
  gradient: string;
  image: string;
  desc: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Sunkey Glow Drops",
    type: "SPF 50 Daily Serum",
    price: "$28",
    rating: 4.9,
    reviewsCount: 142,
    tag: "Best Seller",
    gradient: "from-primary-yellow/30 to-primary-peach/30",
    image: "/sunkey_bottle.png",
    desc: "Lightweight, antioxidant-rich serum with Jeju extract for a fresh dewy finish. Perfect under makeup.",
  },
  {
    id: 2,
    name: "Barrier Bounce Cream",
    type: "Daily Hydrating Gel",
    price: "$24",
    rating: 4.8,
    reviewsCount: 96,
    tag: "Award Winner",
    gradient: "from-primary-peach/30 to-primary-coral/30",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=600&h=800",
    desc: "Plumping moisturizer packed with ceramides and water lily extracts. Zero stickiness, pure bounce.",
  },
  {
    id: 3,
    name: "Jeju Mint Jelly Cleanse",
    type: "Balancing Amino Wash",
    price: "$18",
    rating: 4.7,
    reviewsCount: 78,
    gradient: "from-secondary-mint/40 to-secondary-sky/40",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=600&h=800",
    desc: "Calming jelly cleanser that melts SPF and impurities without stripping your skin's natural moisture.",
  },
  {
    id: 4,
    name: "Cloud Screen Mist",
    type: "Mineral SPF 30 Setting Spray",
    price: "$32",
    rating: 4.9,
    reviewsCount: 110,
    tag: "New Arrival",
    gradient: "from-secondary-sky/40 to-secondary-lavender/40",
    image: "https://images.unsplash.com/photo-1556228720-1c27befd5138?auto=format&fit=crop&q=80&w=600&h=800",
    desc: "Super-fine broad spectrum mist. Reapply over makeup throughout the day with zero smudge.",
  }
];

export function ProductShowcase() {
  const [activeQuickAddProduct, setActiveQuickAddProduct] = useState<Product | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleAddToCart = (productName: string) => {
    setActiveQuickAddProduct(null);
    setSuccessMessage(`${productName} added to your bag! ☀️`);
    setTimeout(() => setSuccessMessage(null), 3500);
  };

  return (
    <section id="bestsellers" className="py-28 bg-primary-cream relative overflow-hidden">
      {/* Background visual helpers */}
      <div className="absolute top-[30%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-secondary-lavender/10 blur-3xl" />
      <div className="absolute bottom-[10%] left-[-10%] w-[30vw] h-[30vw] rounded-full bg-primary-yellow/10 blur-3xl" />

      {/* Cart success alert banner */}
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            className="fixed top-24 inset-x-0 mx-auto z-50 w-full max-w-sm px-4"
          >
            <div className="bg-foreground text-background py-4 px-6 rounded-full shadow-2xl flex items-center justify-between border border-white/20">
              <span className="font-extrabold text-sm flex items-center gap-2">
                <Check size={16} className="text-secondary-mint" />
                {successMessage}
              </span>
              <button onClick={() => setSuccessMessage(null)} className="p-1 hover:text-primary-coral">
                <X size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2 bg-primary-peach/20 px-3.5 py-1.5 rounded-full mb-3"
            >
              <ShoppingCart size={12} className="text-primary-coral" />
              <span className="text-[10px] font-black uppercase tracking-widest text-primary-coral">
                Skincare Favorites
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.05]"
            >
              Meet Your <br className="hidden md:block" /> New Obsession.
            </motion.h2>
          </div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group flex items-center space-x-2.5 font-black text-sm uppercase tracking-wider text-foreground hover:text-primary-coral transition-colors cursor-pointer"
          >
            <span>Explore All Skincare</span>
            <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
          </motion.button>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -12 }}
              className="group relative flex flex-col h-full rounded-[2.2rem] transition-all duration-300"
            >
              {/* Animated Conic Gradient Border container */}
              <div className="glow-border-animate relative w-full h-full p-1 bg-white/30 backdrop-blur-md rounded-[2.2rem] flex flex-col justify-between overflow-hidden shadow-lg border border-white/50">
                {/* Product Image Box */}
                <div className={`relative w-full aspect-[4/5] rounded-[1.8rem] bg-gradient-to-tr ${product.gradient} overflow-hidden flex items-center justify-center p-6 transition-all duration-500`}>
                  {product.tag && (
                    <span className="absolute top-4 left-4 bg-white/95 px-3 py-1 rounded-full font-black text-[9px] uppercase tracking-wider text-foreground border border-black/5 shadow-sm">
                      {product.tag}
                    </span>
                  )}
                  <div className="absolute top-4 right-4 bg-white/95 px-2.5 py-1 rounded-full font-extrabold text-[10px] text-foreground border border-black/5 flex items-center gap-1 shadow-sm">
                    <Star size={10} className="fill-primary-yellow text-primary-yellow" />
                    {product.rating}
                  </div>
                  
                  {/* Image with zoom on card hover */}
                  <div className="w-[85%] h-[85%] flex items-center justify-center pointer-events-none">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain drop-shadow-[0_15px_20px_rgba(0,0,0,0.08)] transform group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Details Area */}
                <div className="p-5 flex flex-col flex-grow justify-between">
                  <div className="mb-4">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-lg font-black text-foreground tracking-tight line-clamp-1">
                        {product.name}
                      </h3>
                      <span className="font-extrabold text-sm text-foreground bg-primary-peach/10 px-2 py-0.5 rounded">
                        {product.price}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-gray-500">{product.type}</p>
                  </div>

                  {/* Add to bag action button (expands on hover) */}
                  <button
                    onClick={() => setActiveQuickAddProduct(product)}
                    className="w-full py-3.5 bg-foreground text-background hover:bg-primary-coral rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors duration-300 shadow-md group/btn cursor-pointer"
                  >
                    <Plus size={14} className="group-hover/btn:rotate-90 transition-transform" />
                    <span>Quick Add</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Add Bottom Drawer Modal */}
      <AnimatePresence>
        {activeQuickAddProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end justify-center"
            onClick={() => setActiveQuickAddProduct(null)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="bg-primary-cream rounded-t-[3rem] w-full max-w-lg p-8 shadow-2xl relative border-t border-white/50"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveQuickAddProduct(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/60 hover:bg-white border border-black/5"
              >
                <X size={18} />
              </button>

              <div className="flex gap-6 mt-4">
                <div className={`w-32 h-32 rounded-2xl bg-gradient-to-tr ${activeQuickAddProduct.gradient} flex items-center justify-center p-3 border border-black/5`}>
                  <img
                    src={activeQuickAddProduct.image}
                    alt={activeQuickAddProduct.name}
                    className="w-full h-full object-contain drop-shadow"
                  />
                </div>
                <div className="flex-grow">
                  <span className="text-[10px] font-black uppercase tracking-wider text-primary-coral">
                    {activeQuickAddProduct.type}
                  </span>
                  <h3 className="text-2xl font-black text-foreground tracking-tight mt-0.5">
                    {activeQuickAddProduct.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1.5 mb-2">
                    <span className="font-extrabold text-lg text-primary-coral">
                      {activeQuickAddProduct.price}
                    </span>
                    <span className="text-gray-400 text-xs">|</span>
                    <div className="flex items-center text-xs text-foreground font-semibold">
                      <Star size={12} className="fill-primary-yellow text-primary-yellow mr-1" />
                      {activeQuickAddProduct.rating} ({activeQuickAddProduct.reviewsCount} reviews)
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-gray-600 leading-relaxed">
                    {activeQuickAddProduct.desc}
                  </p>
                </div>
              </div>

              {/* Preferences Selection */}
              <div className="mt-6 space-y-4">
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-500 tracking-wider">Select Glow Option</label>
                  <div className="flex gap-3 mt-2">
                    <button className="px-4 py-2 border-2 border-foreground bg-foreground text-background rounded-full font-black text-xs">
                      Natural Dewy
                    </button>
                    <button className="px-4 py-2 border-2 border-black/10 hover:border-foreground rounded-full font-black text-xs transition-colors">
                      Golden Glow
                    </button>
                  </div>
                </div>
                
                <button
                  onClick={() => handleAddToCart(activeQuickAddProduct.name)}
                  className="w-full py-4 bg-foreground hover:bg-primary-coral text-background rounded-full font-black text-sm uppercase tracking-widest mt-6 transition-colors duration-300 shadow-xl cursor-pointer"
                >
                  Add To Bag • {activeQuickAddProduct.price}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
