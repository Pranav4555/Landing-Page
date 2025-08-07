export const Features = () => {
  const features = [
    {
      title: "Collaborate on everything",
      description: "From deployments to tasks, work with your team every step of the way.",
      icon: "🤝"
    },
    {
      title: "Crafted for your favorite tools",
      description: "Connect your tools - we'll handle the rest. Many integrations, with more to come.",
      icon: "🔧"
    },
    {
      title: "Real-time synchronization",
      description: "Stay in sync with your team across all projects and deployments.",
      icon: "⚡"
    },
    {
      title: "Secure by design",
      description: "Enterprise-grade security with end-to-end encryption for all communications.",
      icon: "🔒"
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary rounded-full blur-3xl opacity-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-dark rounded-full blur-3xl opacity-5" />
      
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-text bg-clip-text text-transparent">
                The complete developer experience
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to build, deploy, and collaborate on software projects.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="animate-fade-in-up group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="bg-gradient-glass backdrop-blur-sm rounded-2xl border border-primary/20 p-8 h-full group-hover:border-primary/40 group-hover:shadow-cosmic transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl mb-4 p-3 bg-primary/10 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>

                  {/* Decorative gradient border */}
                  <div className="mt-6 h-1 bg-gradient-cosmic rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};