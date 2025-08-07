import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  children: React.ReactNode;
  className?: string;
  animation?: "fade-up" | "fade-in" | "slide-left" | "slide-right" | "scale-in" | "typewriter" | "bounce-in";
  delay?: number;
  duration?: number;
  stagger?: boolean;
}

export const AnimatedText = ({ 
  children, 
  className, 
  animation = "fade-up", 
  delay = 0,
  duration = 600,
  stagger = false 
}: AnimatedTextProps) => {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  const getAnimationClass = () => {
    switch (animation) {
      case "fade-up":
        return isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8";
      case "fade-in":
        return isVisible ? "animate-fade-in" : "opacity-0";
      case "slide-left":
        return isVisible ? "animate-slide-in-left" : "opacity-0 translate-x-8";
      case "slide-right":
        return isVisible ? "animate-slide-in-right" : "opacity-0 -translate-x-8";
      case "scale-in":
        return isVisible ? "animate-scale-in" : "opacity-0 scale-95";
      case "typewriter":
        return isVisible ? "animate-typewriter" : "opacity-0";
      case "bounce-in":
        return isVisible ? "animate-bounce-in" : "opacity-0 scale-95";
      default:
        return isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8";
    }
  };

  return (
    <div
      ref={elementRef}
      className={cn(
        "transition-all duration-700 ease-out",
        getAnimationClass(),
        className
      )}
      style={{ 
        animationDelay: `${delay}ms`,
        animationDuration: `${duration}ms`
      }}
    >
      {children}
    </div>
  );
};