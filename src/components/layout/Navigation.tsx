import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Search, Menu, X, Home, Compass, Sparkles, Leaf, MessageSquare } from "lucide-react";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      
      // Determine active section based on scroll position
      const sections = ["home", "bestsellers", "journey", "ingredients", "reviews"];
      const scrollPos = window.scrollY + 200;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  const menuItems = [
    { label: "Shop", id: "bestsellers", icon: <ShoppingBag size={18} /> },
    { label: "Journey", id: "journey", icon: <Compass size={18} /> },
    { label: "Ingredients", id: "ingredients", icon: <Leaf size={18} /> },
    { label: "Reviews", id: "reviews", icon: <MessageSquare size={18} /> },
  ];

  return (
    <>
      {/* Top Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          scrolled
            ? "py-3 bg-white/70 backdrop-blur-md border-b border-white/40 shadow-sm"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 -ml-2 text-foreground hover:text-primary-coral transition-colors"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Toggle menu"
          >
            <Menu size={26} />
          </button>

          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="text-2xl font-black tracking-tighter text-foreground group flex items-center space-x-1"
          >
            <span className="bg-gradient-to-r from-primary-coral to-accent-pink bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
              SUNKEY.
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-8 font-semibold text-sm tracking-wide">
            <button
              onClick={() => scrollToSection("home")}
              className={`transition-colors py-2 relative ${
                activeSection === "home" ? "text-primary-coral" : "hover:text-primary-coral"
              }`}
            >
              Home
              {activeSection === "home" && (
                <motion.span
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary-coral to-accent-pink rounded-full"
                />
              )}
            </button>
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`transition-colors py-2 relative ${
                  activeSection === item.id ? "text-primary-coral" : "hover:text-primary-coral"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary-coral to-accent-pink rounded-full"
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Cart Icon */}
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:text-primary-coral transition-colors">
              <Search size={20} />
            </button>
            <button className="relative p-2 hover:text-primary-coral transition-colors group">
              <ShoppingBag size={20} />
              <span className="absolute top-0 right-0 bg-primary-coral text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-background group-hover:scale-110 transition-transform">
                2
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-md lg:hidden"
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-[85vw] max-w-[400px] h-full bg-primary-cream flex flex-col p-8 shadow-2xl relative"
            >
              <div className="flex justify-between items-center mb-10">
                <span className="text-2xl font-black bg-gradient-to-r from-primary-coral to-accent-pink bg-clip-text text-transparent">
                  SUNKEY.
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 -mr-2 text-foreground hover:text-primary-coral rounded-full bg-white/50 border border-black/5"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              <nav className="flex flex-col space-y-6 text-2xl font-extrabold tracking-tight">
                <button
                  onClick={() => scrollToSection("home")}
                  className="text-left py-2 hover:text-primary-coral border-b border-black/5 flex justify-between items-center group"
                >
                  <span className="group-hover:translate-x-2 transition-transform duration-300">Home</span>
                  <Home className="text-gray-400" />
                </button>
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-left py-2 hover:text-primary-coral border-b border-black/5 flex justify-between items-center group"
                  >
                    <span className="group-hover:translate-x-2 transition-transform duration-300">{item.label}</span>
                    <span className="text-gray-400">{item.icon}</span>
                  </button>
                ))}
              </nav>

              <div className="mt-auto space-y-6">
                <div className="p-4 rounded-2xl glass bg-white/40 border border-white/50 shadow-sm">
                  <p className="text-xs font-black uppercase text-primary-coral tracking-widest mb-1">Weekly Glow Club</p>
                  <p className="text-sm font-bold text-gray-700">Join for skincare tips & 15% off your first SPF drops.</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Slide into our DMs</p>
                  <div className="flex space-x-4">
                    <a href="#" className="text-sm font-black text-foreground hover:text-primary-coral transition-colors">Instagram</a>
                    <a href="#" className="text-sm font-black text-foreground hover:text-primary-coral transition-colors">TikTok</a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bottom App Bar Navigation (Mobile Only) */}
      <div className="fixed bottom-6 inset-x-0 z-40 flex justify-center lg:hidden px-4 pointer-events-none">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
          className="glass rounded-full px-6 py-3 flex justify-between items-center w-full max-w-[360px] shadow-lg border border-white/50 pointer-events-auto"
        >
          <button
            onClick={() => scrollToSection("home")}
            className={`flex flex-col items-center space-y-1 transition-all ${
              activeSection === "home" ? "text-primary-coral scale-110" : "text-gray-600 hover:text-primary-coral"
            }`}
          >
            <Home size={18} />
            <span className="text-[9px] font-black uppercase tracking-wider">Home</span>
          </button>
          
          <button
            onClick={() => scrollToSection("bestsellers")}
            className={`flex flex-col items-center space-y-1 transition-all ${
              activeSection === "bestsellers" ? "text-primary-coral scale-110" : "text-gray-600 hover:text-primary-coral"
            }`}
          >
            <ShoppingBag size={18} />
            <span className="text-[9px] font-black uppercase tracking-wider">Shop</span>
          </button>

          <button
            onClick={() => scrollToSection("journey")}
            className={`flex flex-col items-center space-y-1 transition-all ${
              activeSection === "journey" ? "text-primary-coral scale-110" : "text-gray-600 hover:text-primary-coral"
            }`}
          >
            <Sparkles size={18} />
            <span className="text-[9px] font-black uppercase tracking-wider">Journey</span>
          </button>

          <button
            onClick={() => scrollToSection("ingredients")}
            className={`flex flex-col items-center space-y-1 transition-all ${
              activeSection === "ingredients" ? "text-primary-coral scale-110" : "text-gray-600 hover:text-primary-coral"
            }`}
          >
            <Leaf size={18} />
            <span className="text-[9px] font-black uppercase tracking-wider">Actives</span>
          </button>

          <button
            onClick={() => scrollToSection("reviews")}
            className={`flex flex-col items-center space-y-1 transition-all ${
              activeSection === "reviews" ? "text-primary-coral scale-110" : "text-gray-600 hover:text-primary-coral"
            }`}
          >
            <MessageSquare size={18} />
            <span className="text-[9px] font-black uppercase tracking-wider">Love</span>
          </button>
        </motion.div>
      </div>
    </>
  );
}
