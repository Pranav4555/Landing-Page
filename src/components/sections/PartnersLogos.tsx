export const PartnersLogos = () => {
  const partners = [
    { name: "Million", logo: "M" },
    { name: "Tabler", logo: "T" },
    { name: "SolidJS", logo: "S" },
    { name: "Starship", logo: "★" },
    { name: "Astro", logo: "A" },
    { name: "Railway", logo: "R" },
    { name: "GitHub", logo: "G" },
    { name: "Netlify", logo: "N" }
  ];

  return (
    <section className="py-16 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-muted-foreground animate-fade-in-up">
            Join the maintainers and contributors to the largest open-source projects
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-4 md:grid-cols-8 gap-8 items-center">
            {partners.map((partner, index) => (
              <div
                key={partner.name}
                className="animate-fade-in-up flex items-center justify-center group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-gradient-glass backdrop-blur-sm rounded-xl border border-primary/20 flex items-center justify-center text-primary font-bold text-lg group-hover:border-primary/40 group-hover:shadow-glow-purple transition-all duration-300">
                  {partner.logo}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};