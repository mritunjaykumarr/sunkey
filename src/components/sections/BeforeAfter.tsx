import { useState, useRef, useEffect } from "react";
import { Sparkles, ArrowLeftRight } from "lucide-react";

export function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 0) return;
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchend", handleMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, []);

  return (
    <section id="reviews" className="py-28 bg-background relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-[20%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-primary-peach/10 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] font-black uppercase tracking-widest text-primary-coral bg-primary-peach/20 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Real Clinical Proof
          </span>
          <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.05]">
            See The Dewy Difference.
          </h2>
          <p className="text-gray-700 font-semibold text-base md:text-lg mt-4 max-w-xl mx-auto">
            Say goodbye to dull, sun-parched skin. Drag the slider to reveal how Sunkey locks in intense hydration and leaves a healthy, invisible glow.
          </p>
        </div>

        {/* Drag Slider Box */}
        <div className="max-w-3xl mx-auto">
          <div 
            ref={containerRef}
            className="relative w-full aspect-[16/10] rounded-[3rem] overflow-hidden select-none shadow-2xl border-4 border-white cursor-ew-resize"
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
          >
            {/* "Before" Image (Dull / Matte) - Base Layer */}
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1200" 
                alt="Before Skincare: Dry Dull Skin" 
                className="w-full h-full object-cover grayscale saturate-[0.35] brightness-[0.85]"
              />
              <div className="absolute top-6 left-6 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full font-black text-xs uppercase tracking-widest text-white">
                Before: Sun-Stripped
              </div>
            </div>

            {/* "After" Image (Radiant / Dewy) - Top Layer with clip-path/width */}
            <div 
              className="absolute inset-y-0 left-0 z-10 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="absolute inset-0 w-[100vw] max-w-[48rem] h-full" style={{ width: containerRef.current?.getBoundingClientRect().width }}>
                <img 
                  src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1200" 
                  alt="After Skincare: Radiant Hydrated Skin" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-peach/10 to-primary-yellow/10 mix-blend-color-burn" />
              </div>
              <div className="absolute top-6 left-6 bg-primary-coral/90 backdrop-blur-md px-4 py-2 rounded-full font-black text-xs uppercase tracking-widest text-white shadow-lg flex items-center gap-1.5">
                <Sparkles size={12} className="fill-white" />
                After: Dewy Hydration
              </div>
            </div>

            {/* Slider Divider bar and handle */}
            <div 
              className="absolute inset-y-0 z-20 w-[4px] bg-white pointer-events-none shadow"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-foreground text-background border-4 border-white rounded-full flex items-center justify-center shadow-2xl cursor-grab active:cursor-grabbing">
                <ArrowLeftRight size={18} />
              </div>
            </div>

            {/* Helper drag instruction badge */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/85 backdrop-blur-sm border border-black/5 px-4 py-2 rounded-full text-xs font-black uppercase text-foreground tracking-widest z-20 pointer-events-none shadow-sm flex items-center gap-2">
              <ArrowLeftRight size={12} className="text-primary-coral" />
              Drag to compare
            </div>
          </div>
        </div>

        {/* Stats metrics card below slider */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mt-12">
          <div className="glass-card p-6 rounded-[2rem] text-center border border-white">
            <h4 className="text-3xl font-black text-primary-coral">+140%</h4>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mt-1">Instant Moisture Surge</p>
          </div>
          <div className="glass-card p-6 rounded-[2rem] text-center border border-white">
            <h4 className="text-3xl font-black text-primary-coral">98%</h4>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mt-1">Felt Zero Cast or Residue</p>
          </div>
          <div className="glass-card p-6 rounded-[2rem] text-center border border-white">
            <h4 className="text-3xl font-black text-primary-coral">24H</h4>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mt-1">Dewy Locked Moisture</p>
          </div>
        </div>

      </div>
    </section>
  );
}
