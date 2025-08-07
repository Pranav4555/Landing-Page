import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { AnimatedText } from "@/components/ui/animated-text";
import { ParallaxContainer } from "@/components/ui/parallax-container";
import { useMousePosition } from "@/hooks/useScrollAnimation";
import cosmicBg from "@/assets/cosmic-bg.jpg";

export const Hero = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const mousePosition = useMousePosition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  // Mouse-following effect for floating elements
  const getMouseOffset = (intensity: number = 0.05) => ({
    transform: `translate(${(mousePosition.x - window.innerWidth / 2) * intensity}px, ${(mousePosition.y - window.innerHeight / 2) * intensity}px)`
  });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${cosmicBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-hero opacity-90" />
      
      {/* Enhanced Floating elements with mouse interaction */}
      <ParallaxContainer speed={0.3} className="absolute top-1/4 left-1/4">
        <div 
          className="w-64 h-64 bg-primary rounded-full blur-3xl opacity-20 animate-float-slow"
          style={getMouseOffset(0.02)}
        />
      </ParallaxContainer>
      
      <ParallaxContainer speed={0.2} className="absolute bottom-1/4 right-1/4">
        <div 
          className="w-48 h-48 bg-primary-dark rounded-full blur-3xl opacity-15 animate-float-slow"
          style={{ 
            ...getMouseOffset(-0.03),
            animationDelay: '2s'
          }}
        />
      </ParallaxContainer>

      {/* Additional floating orbs */}
      <ParallaxContainer speed={0.4} className="absolute top-1/3 right-1/3">
        <div 
          className="w-32 h-32 bg-accent rounded-full blur-2xl opacity-25 animate-glow-pulse"
          style={getMouseOffset(0.04)}
        />
      </ParallaxContainer>

      <ParallaxContainer speed={0.15} className="absolute bottom-1/3 left-1/5">
        <div 
          className="w-40 h-40 bg-primary rounded-full blur-3xl opacity-10 animate-float-slow"
          style={{ 
            ...getMouseOffset(0.02),
            animationDelay: '4s'
          }}
        />
      </ParallaxContainer>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
        {/* Announcement Badge */}
        <AnimatedText animation="fade-in" delay={200}>
          <Badge variant="outline" className="bg-card-glass backdrop-blur-sm border-primary/30 text-primary hover:bg-primary/10 text-sm px-4 py-2 hover-glow">
            ✨ Announcing our $1.4M Fundraise
          </Badge>
        </AnimatedText>

        {/* Main Heading with staggered animation */}
        <div className="mb-6">
          <AnimatedText animation="fade-up" delay={400}>
            <h1 className="text-6xl md:text-8xl font-bold mb-4 leading-tight">
              <span className="text-foreground">Dimension is the new</span>
            </h1>
          </AnimatedText>
          
          <AnimatedText animation="scale-in" delay={600}>
            <h1 className="text-6xl md:text-8xl font-bold leading-tight">
              <span className="bg-gradient-text bg-clip-text text-transparent animate-gradient bg-[length:200%_200%] hover-scale cursor-default">
                standard for collaboration
              </span>
            </h1>
          </AnimatedText>
        </div>

        {/* Subtitle */}
        <AnimatedText animation="fade-up" delay={800}>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            Chat, code, cloud, deployments, and more.
          </p>
        </AnimatedText>

        {/* Email Signup */}
        <AnimatedText animation="bounce-in" delay={1000}>
          <div className="max-w-md mx-auto">
            {isSubscribed ? (
              <div className="bg-gradient-glass backdrop-blur-sm rounded-lg p-6 border border-primary/30 animate-glow-pulse">
                <p className="text-primary text-lg font-medium">You've joined the waitlist! 🎉</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-3">
                <Input
                  type="email"
                  placeholder="Email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-card-glass backdrop-blur-sm border-primary/30 text-foreground placeholder:text-muted-foreground focus:ring-primary hover-glow transition-all duration-300"
                  required
                />
                <Button 
                  type="submit"
                  className="bg-gradient-cosmic hover:shadow-glow-purple hover-lift transition-all duration-300 px-8"
                >
                  Join waitlist
                </Button>
              </form>
            )}
          </div>
        </AnimatedText>

        {/* Social Proof */}
        <AnimatedText animation="fade-in" delay={1200}>
          <p className="text-muted-foreground mt-8">
            Join the maintainers and contributors to the largest open-source projects on our waitlist.
          </p>
        </AnimatedText>
      </div>
    </section>
  );
};