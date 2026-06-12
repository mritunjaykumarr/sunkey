import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Search, Menu, X } from "lucide-react";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        scrolled ? "py-4 glass-dark shadow-sm" : "py-6 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-foreground hover:text-primary-coral transition-colors"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu size={28} />
        </button>

        {/* Logo */}
        <a href="/" className="text-2xl font-bold tracking-tighter text-foreground hover:text-primary-coral transition-colors duration-300 z-50">
          SUNKEY.
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-10 font-medium text-sm tracking-wide">
          <a href="#shop" className="hover:text-primary-coral transition-colors relative group">
            Shop All
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary-coral transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#bestsellers" className="hover:text-primary-coral transition-colors relative group">
            Bestsellers
          </a>
          <a href="#about" className="hover:text-primary-coral transition-colors relative group">
            Our Story
          </a>
          <a href="#ingredients" className="hover:text-primary-coral transition-colors relative group">
            Ingredients
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-6 z-50">
          <button className="hidden sm:block hover:text-primary-coral transition-colors">
            <Search size={22} />
          </button>
          <button className="relative hover:text-primary-coral transition-colors group">
            <ShoppingBag size={22} />
            <span className="absolute -top-1.5 -right-1.5 bg-primary-yellow text-foreground text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              2
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-background flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-2xl font-bold tracking-tighter">SUNKEY.</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-foreground hover:text-primary-coral p-2"
              >
                <X size={32} />
              </button>
            </div>
            
            <nav className="flex flex-col space-y-8 text-3xl font-medium tracking-tight">
              <a href="#shop" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary-coral hover:translate-x-2 transition-all">Shop All</a>
              <a href="#bestsellers" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary-coral hover:translate-x-2 transition-all">Bestsellers</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary-coral hover:translate-x-2 transition-all">Our Story</a>
              <a href="#ingredients" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary-coral hover:translate-x-2 transition-all">Ingredients</a>
            </nav>
            
            <div className="mt-auto pb-8">
              <p className="text-sm text-gray-500 mb-4">Follow us</p>
              <div className="flex space-x-6">
                <a href="#" className="font-medium hover:text-primary-coral">Instagram</a>
                <a href="#" className="font-medium hover:text-primary-coral">TikTok</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
