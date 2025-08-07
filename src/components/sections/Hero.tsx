import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import cosmicBg from "@/assets/cosmic-bg.jpg";

export const Hero = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${cosmicBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-hero opacity-90" />
      
      {/* Floating elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary rounded-full blur-3xl opacity-20 animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-primary-dark rounded-full blur-3xl opacity-15 animate-float delay-1000" />
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
        {/* Announcement Badge */}
        <div className="animate-fade-in-up mb-8">
          <Badge variant="outline" className="bg-card-glass backdrop-blur-sm border-primary/30 text-primary hover:bg-primary/10 text-sm px-4 py-2">
            ✨ Announcing our $1.4M Fundraise
          </Badge>
        </div>

        {/* Main Heading */}
        <div className="animate-fade-in-up delay-150 mb-6">
          <h1 className="text-6xl md:text-8xl font-bold mb-4 leading-tight">
            <span className="text-foreground">Dimension is the new</span>
            <br />
            <span className="bg-gradient-text bg-clip-text text-transparent animate-gradient bg-[length:200%_200%]">
              standard for collaboration
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <p className="animate-fade-in-up delay-300 text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto">
          Chat, code, cloud, deployments, and more.
        </p>

        {/* Email Signup */}
        <div className="animate-fade-in-up delay-450 max-w-md mx-auto">
          {isSubscribed ? (
            <div className="bg-gradient-glass backdrop-blur-sm rounded-lg p-6 border border-primary/30">
              <p className="text-primary text-lg font-medium">You've joined the waitlist! 🎉</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-3">
              <Input
                type="email"
                placeholder="Email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-card-glass backdrop-blur-sm border-primary/30 text-foreground placeholder:text-muted-foreground focus:ring-primary"
                required
              />
              <Button 
                type="submit"
                className="bg-gradient-cosmic hover:shadow-glow-purple transition-all duration-300 px-8"
              >
                Join waitlist
              </Button>
            </form>
          )}
        </div>

        {/* Social Proof */}
        <p className="animate-fade-in-up delay-600 text-muted-foreground mt-8">
          Join the maintainers and contributors to the largest open-source projects on our waitlist.
        </p>
      </div>
    </section>
  );
};