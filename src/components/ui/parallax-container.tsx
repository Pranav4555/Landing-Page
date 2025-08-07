import { useParallax } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

interface ParallaxContainerProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  direction?: "up" | "down" | "left" | "right";
}

export const ParallaxContainer = ({ 
  children, 
  className, 
  speed = 0.5, 
  direction = "up" 
}: ParallaxContainerProps) => {
  const scrollY = useParallax();
  
  const getTransform = () => {
    const offset = scrollY * speed;
    switch (direction) {
      case "up":
        return `translateY(${-offset}px)`;
      case "down":
        return `translateY(${offset}px)`;
      case "left":
        return `translateX(${-offset}px)`;
      case "right":
        return `translateX(${offset}px)`;
      default:
        return `translateY(${-offset}px)`;
    }
  };

  return (
    <div
      className={cn("transition-transform duration-75 ease-out", className)}
      style={{ transform: getTransform() }}
    >
      {children}
    </div>
  );
};