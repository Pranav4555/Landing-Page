import { AnimatedText } from "@/components/ui/animated-text";
import { ParallaxContainer } from "@/components/ui/parallax-container";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const ChatShowcase = () => {
  const { elementRef: chatRef, isVisible: chatVisible } = useScrollAnimation({ threshold: 0.3 });

  const messages = [
    {
      id: 1,
      user: "Tejas",
      time: "1:14 PM",
      message: "Cool - have a few improvements in mind - here's a meet!",
      avatar: "T"
    },
    {
      id: 2,
      user: "Ari",
      time: "1:15 PM", 
      message: "There are a few items on the tasklist that needs to be addressed on iOS.",
      avatar: "A"
    },
    {
      id: 3,
      user: "Tejas",
      time: "1:16 PM",
      message: "Awesome! Make sure it looks as close to the Figma as possible 👍",
      avatar: "T"
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Enhanced Background Effects with Parallax */}
      <ParallaxContainer speed={0.2} className="absolute top-1/2 left-0">
        <div className="w-96 h-96 bg-primary rounded-full blur-3xl opacity-10 animate-glow-pulse" />
      </ParallaxContainer>
      
      <ParallaxContainer speed={0.3} className="absolute bottom-0 right-0">
        <div className="w-64 h-64 bg-primary-dark rounded-full blur-3xl opacity-5 animate-float-slow" />
      </ParallaxContainer>
      
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text Content with Advanced Animations */}
            <div className="space-y-8">
              <AnimatedText animation="fade-up" delay={200}>
                <h2 className="text-4xl md:text-6xl font-bold mb-6">
                  <span className="text-foreground">Build software </span>
                  <span className="bg-gradient-text bg-clip-text text-transparent hover-scale cursor-default">
                    faster, together.
                  </span>
                </h2>
                <p className="text-xl text-muted-foreground">
                  The most complete developer experience.
                </p>
              </AnimatedText>

              <AnimatedText animation="slide-left" delay={400}>
                <div className="space-y-6">
                  <div className="flex items-start gap-4 hover-lift cursor-pointer group">
                    <div className="w-2 h-2 bg-primary rounded-full mt-3 group-hover:animate-glow-pulse" />
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        Collaborate on everything.
                      </h3>
                      <p className="text-muted-foreground">
                        From deployments to tasks, work with your team every step of the way.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 hover-lift cursor-pointer group">
                    <div className="w-2 h-2 bg-primary rounded-full mt-3 group-hover:animate-glow-pulse" />
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        Real-time everything.
                      </h3>
                      <p className="text-muted-foreground">
                        See changes instantly across your team, from code to conversations.
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedText>
            </div>

            {/* Enhanced Chat Interface Mockup */}
            <AnimatedText animation="scale-in" delay={600}>
              <div 
                ref={chatRef}
                className={`transition-all duration-1000 ${
                  chatVisible ? 'transform-none' : 'translate-x-8 opacity-0'
                }`}
              >
                <div className="bg-gradient-glass backdrop-blur-sm rounded-2xl border border-primary/20 p-8 shadow-cosmic hover-lift hover-glow group">
                  {/* Chat Header with Animation */}
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-primary/20">
                    <div className="w-8 h-8 bg-gradient-cosmic rounded-lg flex items-center justify-center text-sm font-bold group-hover:animate-bounce-in">
                      D
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Core Team</h4>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <p className="text-sm text-muted-foreground">3 members online</p>
                      </div>
                    </div>
                  </div>

                  {/* Messages with Staggered Animation */}
                  <div className="space-y-4">
                    {messages.map((msg, index) => (
                      <div 
                        key={msg.id} 
                        className={`flex items-start gap-3 transition-all duration-500 hover-lift group/message ${
                          chatVisible ? `stagger-${index + 1} animate-fade-in-up` : 'opacity-0'
                        }`}
                      >
                        <div className="w-8 h-8 bg-gradient-cosmic rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 group-hover/message:animate-bounce-in">
                          {msg.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-foreground text-sm group-hover/message:text-primary transition-colors">
                              {msg.user}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {msg.time}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground break-words group-hover/message:text-foreground transition-colors">
                            {msg.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Enhanced Input with Animation */}
                  <div className="mt-6 pt-4 border-t border-primary/20">
                    <div className="bg-muted/50 rounded-lg px-4 py-3 hover:bg-muted/70 transition-all duration-300 cursor-text group-hover:animate-shimmer">
                      <p className="text-sm text-muted-foreground">
                        Type a message...
                      </p>
                    </div>
                  </div>

                  {/* Floating Action Indicators */}
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full animate-glow-pulse"></div>
                  <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-accent rounded-full animate-glow-pulse" style={{ animationDelay: '1s' }}></div>
                </div>
              </div>
            </AnimatedText>
          </div>
        </div>
      </div>
    </section>
  );
};