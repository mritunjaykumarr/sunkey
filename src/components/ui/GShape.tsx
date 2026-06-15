import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "../../lib/utils";

interface GShapeProps {
  className?: string;
  color?: string;
  animate?: boolean;
  blur?: boolean;
  variant?: "solid" | "gradient" | "outline";
  interactive?: boolean;
}

export function GShape({
  className,
  color = "currentColor",
  animate = true,
  blur = false,
  variant = "solid",
  interactive = false,
}: GShapeProps) {
  // Morphing SVG paths that loosely resemble an organic letter 'G'
  const path1 = "M45.5,15.5 C60.2,15.5 72.8,25.3 77.2,38.5 L63.5,42.5 C60.8,34.5 53.8,29.5 45.5,29.5 C34.5,29.5 25.5,38.5 25.5,49.5 C25.5,60.5 34.5,69.5 45.5,69.5 C52.2,69.5 58.2,66.2 61.8,61.2 L45.5,61.2 L45.5,48.5 L78.5,48.5 C79.2,52.5 79.5,56.8 79.5,61.5 C79.5,80.5 64.5,95.5 45.5,95.5 C20.1,95.5 0.5,75.9 0.5,50.5 C0.5,25.1 20.1,5.5 45.5,5.5 C55.8,5.5 65.2,8.8 72.8,14.5 L63.2,25.2 C58.2,21.5 52.1,19.2 45.5,19.2 L45.5,15.5 Z";
  const path2 = "M48.5,12.5 C62.2,12.5 74.8,22.3 79.2,35.5 L65.5,39.5 C62.8,31.5 55.8,26.5 48.5,26.5 C37.5,26.5 28.5,35.5 28.5,46.5 C28.5,57.5 37.5,66.5 48.5,66.5 C55.2,66.5 61.2,63.2 64.8,58.2 L48.5,58.2 L48.5,45.5 L81.5,45.5 C82.2,49.5 82.5,53.8 82.5,58.5 C82.5,77.5 67.5,92.5 48.5,92.5 C23.1,92.5 3.5,72.9 3.5,47.5 C3.5,22.1 23.1,2.5 48.5,2.5 C58.8,2.5 68.2,5.8 75.8,11.5 L66.2,22.2 C61.2,18.5 55.1,16.2 48.5,16.2 L48.5,12.5 Z";
  const path3 = "M42.5,18.5 C57.2,18.5 69.8,28.3 74.2,41.5 L60.5,45.5 C57.8,37.5 50.8,32.5 42.5,32.5 C31.5,32.5 22.5,41.5 22.5,52.5 C22.5,63.5 31.5,72.5 42.5,72.5 C49.2,72.5 55.2,69.2 58.8,64.2 L42.5,64.2 L42.5,51.5 L75.5,51.5 C76.2,55.5 76.5,59.8 76.5,64.5 C76.5,83.5 61.5,98.5 42.5,98.5 C17.1,98.5 -2.5,78.9 -2.5,53.5 C-2.5,28.1 17.1,8.5 42.5,8.5 C52.8,8.5 62.2,11.8 69.8,17.5 L60.2,28.2 C55.2,24.5 49.1,22.2 42.5,22.2 L42.5,18.5 Z";

  // Springy values for mouse follow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 40, damping: 15 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 15 });

  useEffect(() => {
    if (!interactive) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Calculate offset from center of screen
      const x = (e.clientX - window.innerWidth / 2) * 0.04;
      const y = (e.clientY - window.innerHeight / 2) * 0.04;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [interactive, mouseX, mouseY]);

  const morphAnimation = animate
    ? {
        d: [path1, path2, path3, path1],
      }
    : {};

  const rotationAnimation = animate
    ? {
        rotate: [0, 90, 180, 270, 360],
      }
    : {};

  return (
    <motion.svg
      viewBox="0 0 100 100"
      className={cn(
        "origin-center w-full h-full select-none pointer-events-none",
        blur && "filter blur-2xl opacity-60",
        className
      )}
      style={{
        fill: variant === "solid" ? color : "none",
        stroke: variant === "outline" ? color : "none",
        strokeWidth: variant === "outline" ? 1.5 : 0,
        x: interactive ? springX : 0,
        y: interactive ? springY : 0,
      }}
      animate={rotationAnimation}
      transition={
        animate
          ? {
              rotate: {
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              },
            }
          : undefined
      }
    >
      {variant === "gradient" && (
        <defs>
          <linearGradient id="g-gradient-brand" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-primary-coral)" />
            <stop offset="50%" stopColor="var(--color-accent-pink)" />
            <stop offset="100%" stopColor="var(--color-primary-yellow)" />
          </linearGradient>
        </defs>
      )}
      <motion.path
        d={path1}
        fill={variant === "gradient" ? "url(#g-gradient-brand)" : "inherit"}
        animate={morphAnimation}
        transition={
          animate
            ? {
                d: {
                  duration: 8,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                },
              }
            : undefined
        }
      />
    </motion.svg>
  );
}
