
import { ArrowRight } from "lucide-react";
import { GShape } from "../ui/GShape";

export function Footer() {
  return (
    <footer className="relative bg-background pt-32 pb-12 overflow-hidden border-t border-black/5">
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex justify-center items-center opacity-30">
        <GShape animate color="var(--primary-peach)" blur />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 mb-24">
          
          {/* Brand & Newsletter */}
          <div className="flex flex-col space-y-8 max-w-xl">
            <h2 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tighter leading-none -ml-1 text-foreground">
              SUNKEY.
            </h2>
            <p className="text-xl font-medium tracking-tight text-foreground/80">
              Skincare that loves you back.<br/> Glow hard, stay protected.
            </p>
            
            <div className="pt-8">
              <p className="font-bold tracking-widest uppercase text-xs mb-4">Join the club</p>
              <div className="flex w-full max-w-md relative group">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="w-full bg-white/50 border border-black/10 rounded-full py-4 pl-6 pr-16 outline-none focus:border-primary-coral focus:ring-2 focus:ring-primary-coral/20 transition-all font-medium backdrop-blur-md"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-foreground text-background rounded-full flex items-center justify-center group-hover:scale-105 hover:bg-primary-coral transition-all">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 lg:justify-items-end pt-4">
            <div className="flex flex-col space-y-4">
              <h3 className="font-bold text-lg mb-2">Shop</h3>
              <a href="#" className="font-medium text-foreground/70 hover:text-primary-coral transition-colors">All Products</a>
              <a href="#" className="font-medium text-foreground/70 hover:text-primary-coral transition-colors">Bestsellers</a>
              <a href="#" className="font-medium text-foreground/70 hover:text-primary-coral transition-colors">Bundles</a>
              <a href="#" className="font-medium text-foreground/70 hover:text-primary-coral transition-colors">Gift Cards</a>
            </div>
            
            <div className="flex flex-col space-y-4">
              <h3 className="font-bold text-lg mb-2">About</h3>
              <a href="#" className="font-medium text-foreground/70 hover:text-primary-coral transition-colors">Our Story</a>
              <a href="#" className="font-medium text-foreground/70 hover:text-primary-coral transition-colors">Ingredients</a>
              <a href="#" className="font-medium text-foreground/70 hover:text-primary-coral transition-colors">Sustainability</a>
              <a href="#" className="font-medium text-foreground/70 hover:text-primary-coral transition-colors">Careers</a>
            </div>

            <div className="flex flex-col space-y-4">
              <h3 className="font-bold text-lg mb-2">Help</h3>
              <a href="#" className="font-medium text-foreground/70 hover:text-primary-coral transition-colors">FAQ</a>
              <a href="#" className="font-medium text-foreground/70 hover:text-primary-coral transition-colors">Shipping</a>
              <a href="#" className="font-medium text-foreground/70 hover:text-primary-coral transition-colors">Returns</a>
              <a href="#" className="font-medium text-foreground/70 hover:text-primary-coral transition-colors">Contact</a>
            </div>
          </div>

        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-black/10 text-sm font-medium text-foreground/60">
          <p>© {new Date().getFullYear()} Sunkey Skincare. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
