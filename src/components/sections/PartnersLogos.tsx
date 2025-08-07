import { AnimatedText } from "@/components/ui/animated-text";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const PartnersLogos = () => {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.5 });
  
  const partners = [
    { name: "Million", logo: "M", color: "from-red-500 to-orange-500" },
    { name: "Tabler", logo: "T", color: "from-blue-500 to-cyan-500" },
    { name: "SolidJS", logo: "S", color: "from-blue-600 to-purple-600" },
    { name: "Starship", logo: "★", color: "from-yellow-500 to-orange-500" },
    { name: "Astro", logo: "A", color: "from-purple-500 to-pink-500" },
    { name: "Railway", logo: "R", color: "from-gray-700 to-gray-900" },
    { name: "GitHub", logo: "G", color: "from-gray-600 to-gray-800" },
    { name: "Netlify", logo: "N", color: "from-teal-500 to-green-500" }
  ];

  return (
    <section className="py-16 relative overflow-hidden">
      {/* Subtle background animation */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 animate-shimmer"></div>
      
      <div className="container mx-auto px-6">
        <AnimatedText animation="fade-up" delay={200}>
          <div className="text-center mb-12">
            <p className="text-muted-foreground">
              Join the maintainers and contributors to the largest open-source projects
            </p>
          </div>
        </AnimatedText>

        <div className="max-w-5xl mx-auto" ref={elementRef}>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-8 items-center">
            {partners.map((partner, index) => (
              <div
                key={partner.name}
                className={`flex items-center justify-center group transition-all duration-700 ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ 
                  transitionDelay: `${index * 100}ms`,
                  animationDelay: `${index * 100}ms`
                }}
              >
                <div className={`w-12 h-12 bg-gradient-glass backdrop-blur-sm rounded-xl border border-primary/20 flex items-center justify-center text-primary font-bold text-lg 
                  group-hover:border-primary/40 group-hover:shadow-cosmic group-hover:scale-110 
                  transition-all duration-500 hover-lift cursor-pointer
                  before:content-[''] before:absolute before:inset-0 before:rounded-xl 
                  before:bg-gradient-to-r before:${partner.color} before:opacity-0 
                  before:transition-opacity before:duration-300 group-hover:before:opacity-20
                  relative overflow-hidden`}
                >
                  <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                    {partner.logo}
                  </span>
                  
                  {/* Shimmer effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                    translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Floating particles effect */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-primary rounded-full opacity-30 animate-float-slow"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 8}s`,
                  animationDuration: `${8 + Math.random() * 4}s`
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};