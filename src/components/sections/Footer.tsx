import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const footerLinks = {
    Product: ["Features", "Pricing", "Security", "Roadmap"],
    Company: ["About", "Blog", "Careers", "Contact"],
    Resources: ["Documentation", "Help Center", "Community", "Status"],
    Legal: ["Privacy", "Terms", "Cookies", "Licenses"]
  };

  const socialLinks = [
    { name: "Twitter", href: "#", icon: "𝕏" },
    { name: "GitHub", href: "#", icon: "🐙" },
    { name: "Discord", href: "#", icon: "💬" },
    { name: "LinkedIn", href: "#", icon: "🔗" }
  ];

  return (
    <footer className="relative border-t border-primary/20 bg-gradient-glass backdrop-blur-sm">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary rounded-full blur-3xl opacity-5" />
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-primary-dark rounded-full blur-3xl opacity-5" />
      
      <div className="relative z-10">
        {/* Newsletter Section */}
        <div className="border-b border-primary/20">
          <div className="container mx-auto px-6 py-16">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 animate-fade-in-up">
                <span className="bg-gradient-text bg-clip-text text-transparent">
                  Stay in the loop
                </span>
              </h3>
              <p className="text-muted-foreground mb-8 animate-fade-in-up delay-100">
                Get the latest updates on new features, integrations, and developer tools.
              </p>

              {isSubscribed ? (
                <div className="animate-fade-in-up delay-200 bg-gradient-glass backdrop-blur-sm rounded-lg p-6 border border-primary/30">
                  <p className="text-primary text-lg font-medium">Thanks for subscribing! 🎉</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto animate-fade-in-up delay-200">
                  <Input
                    type="email"
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-card-glass backdrop-blur-sm border-primary/30"
                    required
                  />
                  <Button 
                    type="submit"
                    className="bg-gradient-cosmic hover:shadow-glow-purple transition-all duration-300"
                  >
                    Subscribe
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2 animate-fade-in-up">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-gradient-cosmic rounded-lg flex items-center justify-center font-bold">
                  D
                </div>
                <span className="text-xl font-bold text-foreground">Dimension</span>
              </div>
              <p className="text-muted-foreground mb-6 max-w-sm">
                The new standard for collaboration. Chat, code, cloud, deployments, and more.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-gradient-glass backdrop-blur-sm rounded-lg border border-primary/20 flex items-center justify-center text-sm hover:border-primary/40 hover:shadow-glow-purple transition-all duration-300"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Footer Links */}
            {Object.entries(footerLinks).map(([category, links], index) => (
              <div key={category} className="animate-fade-in-up" style={{ animationDelay: `${(index + 1) * 100}ms` }}>
                <h4 className="font-semibold text-foreground mb-4">{category}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors duration-200"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Copyright */}
          <div className="border-t border-primary/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
              <p>© 2024 Dimension. All rights reserved.</p>
              <p>Built with ❤️ for the developer community</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};