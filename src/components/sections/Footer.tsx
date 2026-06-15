import { useState } from "react";
import { ArrowRight, Check, Heart } from "lucide-react";
import { GShape } from "../ui/GShape";

const InstagramIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const TwitterIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="relative bg-foreground text-background pt-32 pb-12 overflow-hidden border-t border-white/5">
      {/* Floating G-Shapes in background for premium glow */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] pointer-events-none opacity-20 z-0">
        <GShape variant="gradient" animate />
      </div>
      <div className="absolute top-[10%] left-[-5%] w-[35vw] h-[35vw] max-w-[350px] max-h-[350px] pointer-events-none opacity-10 z-0">
        <GShape variant="outline" color="var(--color-primary-peach)" animate />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-24 items-start">
          
          {/* Column 1: Brand & Newsletter */}
          <div className="lg:col-span-6 flex flex-col space-y-8 text-left">
            <h2 className="text-6xl sm:text-7xl xl:text-8xl font-black tracking-tighter leading-none -ml-1 text-transparent bg-clip-text bg-gradient-to-r from-primary-peach via-accent-pink to-primary-yellow animate-gradient">
              SUNKEY.
            </h2>
            <p className="text-base font-extrabold text-white/80 max-w-sm leading-relaxed">
              Glow hard. Protect daily.<br />
              Sun protection that loves your skin barrier back. ☀️
            </p>
            
            {/* Newsletter */}
            <div className="pt-4 max-w-md">
              <p className="font-black tracking-widest uppercase text-[10px] text-primary-peach mb-3">
                Join the glow club
              </p>
              
              {subscribed ? (
                <div className="bg-white/10 border border-white/20 rounded-full py-4 px-6 flex items-center justify-between text-white font-extrabold text-sm shadow-xl">
                  <span className="flex items-center gap-2">
                    <Check size={16} className="text-secondary-mint" />
                    You're on the list! Check your inbox 💛
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex w-full relative group">
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email" 
                    className="w-full bg-white/5 border border-white/10 rounded-full py-4.5 pl-6 pr-16 outline-none focus:border-primary-peach focus:bg-white/10 transition-all font-bold text-sm text-white placeholder-white/40"
                  />
                  <button 
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 bg-primary-coral text-white rounded-full flex items-center justify-center hover:scale-105 hover:bg-primary-yellow hover:text-foreground transition-all cursor-pointer shadow-lg"
                    aria-label="Subscribe"
                  >
                    <ArrowRight size={18} />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Columns 2-4: Links */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8 pt-4 text-left">
            
            {/* Shop group */}
            <div className="flex flex-col space-y-4">
              <h3 className="font-black text-sm uppercase tracking-wider text-primary-yellow">Shop</h3>
              <a href="#bestsellers" className="font-extrabold text-sm text-white/60 hover:text-primary-coral transition-colors">All SPF drops</a>
              <a href="#bestsellers" className="font-extrabold text-sm text-white/60 hover:text-primary-coral transition-colors">Bestsellers</a>
              <a href="#bestsellers" className="font-extrabold text-sm text-white/60 hover:text-primary-coral transition-colors">Mini travel size</a>
              <a href="#bestsellers" className="font-extrabold text-sm text-white/60 hover:text-primary-coral transition-colors">Gift Cards</a>
            </div>
            
            {/* About group */}
            <div className="flex flex-col space-y-4">
              <h3 className="font-black text-sm uppercase tracking-wider text-primary-yellow">Brand</h3>
              <a href="#ingredients" className="font-extrabold text-sm text-white/60 hover:text-primary-coral transition-colors">Active science</a>
              <a href="#journey" className="font-extrabold text-sm text-white/60 hover:text-primary-coral transition-colors">Our skin story</a>
              <a href="#reviews" className="font-extrabold text-sm text-white/60 hover:text-primary-coral transition-colors">Sustainability</a>
              <a href="#" className="font-extrabold text-sm text-white/60 hover:text-primary-coral transition-colors">Glow journal</a>
            </div>

            {/* Help group */}
            <div className="flex flex-col space-y-4 col-span-2 sm:col-span-1">
              <h3 className="font-black text-sm uppercase tracking-wider text-primary-yellow">Support</h3>
              <a href="#" className="font-extrabold text-sm text-white/60 hover:text-primary-coral transition-colors">Skincare FAQ</a>
              <a href="#" className="font-extrabold text-sm text-white/60 hover:text-primary-coral transition-colors">Track Shipment</a>
              <a href="#" className="font-extrabold text-sm text-white/60 hover:text-primary-coral transition-colors">Returns portal</a>
              <a href="#" className="font-extrabold text-sm text-white/60 hover:text-primary-coral transition-colors">Talk to experts</a>
            </div>

          </div>

        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs font-bold text-white/40">
          
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center sm:text-left">
            <p>© {new Date().getFullYear()} Sunkey Skincare. Crafted for healthy skin.</p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>

          {/* Socials & Love indicator */}
          <div className="flex items-center space-x-5 mt-6 sm:mt-0">
            <a 
              href="#" 
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:text-primary-peach transition-all"
              aria-label="Instagram"
            >
              <InstagramIcon size={16} />
            </a>
            <a 
              href="#" 
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:text-primary-peach transition-all"
              aria-label="Twitter"
            >
              <TwitterIcon size={16} />
            </a>
            <span className="text-[10px] font-black uppercase text-primary-peach flex items-center gap-1">
              Made with <Heart size={10} className="fill-primary-coral text-primary-coral animate-pulse" /> for all skin
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}
