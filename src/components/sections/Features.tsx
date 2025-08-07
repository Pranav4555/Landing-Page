import { AnimatedText } from "@/components/ui/animated-text";
import { ParallaxContainer } from "@/components/ui/parallax-container";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const Features = () => {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  const features = [
    {
      title: "Collaborate on everything",
      description: "From deployments to tasks, work with your team every step of the way.",
      icon: "🤝",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Crafted for your favorite tools",
      description: "Connect your tools - we'll handle the rest. Many integrations, with more to come.",
      icon: "🔧",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Real-time synchronization",
      description: "Stay in sync with your team across all projects and deployments.",
      icon: "⚡",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      title: "Secure by design",
      description: "Enterprise-grade security with end-to-end encryption for all communications.",
      icon: "🔒",
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Enhanced Background Effects with Parallax */}
      <ParallaxContainer speed={0.3} className="absolute top-0 left-1/4">
        <div className="w-72 h-72 bg-primary rounded-full blur-3xl opacity-10 animate-glow-pulse" />
      </ParallaxContainer>
      
      <ParallaxContainer speed={0.2} className="absolute bottom-0 right-1/4">
        <div className="w-96 h-96 bg-primary-dark rounded-full blur-3xl opacity-5 animate-float-slow" />
      </ParallaxContainer>

      {/* Floating geometric shapes */}
      <ParallaxContainer speed={0.4} className="absolute top-1/3 right-1/6">
        <div className="w-4 h-4 bg-primary rotate-45 opacity-30 animate-float-slow" />
      </ParallaxContainer>
      
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <AnimatedText animation="fade-up" delay={200}>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-text bg-clip-text text-transparent hover-scale cursor-default">
                  The complete developer experience
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Everything you need to build, deploy, and collaborate on software projects.
              </p>
            </div>
          </AnimatedText>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-8" ref={elementRef}>
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`group transition-all duration-700 ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="bg-gradient-glass backdrop-blur-sm rounded-2xl border border-primary/20 p-8 h-full 
                  group-hover:border-primary/40 group-hover:shadow-cosmic hover-lift 
                  transition-all duration-500 relative overflow-hidden">
                  
                  {/* Background gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 
                    group-hover:opacity-5 transition-opacity duration-500 rounded-2xl`} />
                  
                  <div className="flex items-start gap-4 relative z-10">
                    <div className={`text-4xl mb-4 p-3 bg-gradient-to-br ${feature.gradient} 
                      bg-opacity-10 rounded-xl group-hover:scale-110 group-hover:rotate-12 
                      transition-all duration-500 hover-glow`}>
                      {feature.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors duration-300">
                        {feature.description}
                      </p>
                    </div>
                  </div>

                  {/* Enhanced decorative gradient border */}
                  <div className={`mt-6 h-1 bg-gradient-to-r ${feature.gradient} rounded-full 
                    opacity-50 group-hover:opacity-100 group-hover:shadow-lg 
                    transition-all duration-500 group-hover:animate-shimmer`} />

                  {/* Floating corner indicators */}
                  <div className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full 
                    opacity-0 group-hover:opacity-100 group-hover:animate-glow-pulse 
                    transition-all duration-300" />
                  <div className="absolute bottom-2 left-2 w-1.5 h-1.5 bg-accent rounded-full 
                    opacity-0 group-hover:opacity-100 group-hover:animate-glow-pulse 
                    transition-all duration-300" style={{ animationDelay: '200ms' }} />

                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent 
                    translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out" />
                </div>
              </div>
            ))}
          </div>

          {/* Call to action with scroll animation */}
          <AnimatedText animation="bounce-in" delay={800}>
            <div className="text-center mt-16">
              <p className="text-muted-foreground mb-6">
                Ready to transform your development workflow?
              </p>
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-glass backdrop-blur-sm 
                border border-primary/30 rounded-full hover-glow cursor-pointer group">
                <span className="text-primary font-medium">Explore all features</span>
                <span className="text-primary group-hover:translate-x-1 transition-transform duration-300">→</span>
              </div>
            </div>
          </AnimatedText>
        </div>
      </div>
    </section>
  );
};