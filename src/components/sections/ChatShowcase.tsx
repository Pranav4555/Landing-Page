import chatMockup from "@/assets/chat-mockup.jpg";

export const ChatShowcase = () => {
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
      {/* Background Effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary rounded-full blur-3xl opacity-10" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary-dark rounded-full blur-3xl opacity-5" />
      
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <div className="space-y-8">
              <div className="animate-fade-in-up">
                <h2 className="text-4xl md:text-6xl font-bold mb-6">
                  <span className="text-foreground">Build software </span>
                  <span className="bg-gradient-text bg-clip-text text-transparent">
                    faster, together.
                  </span>
                </h2>
                <p className="text-xl text-muted-foreground">
                  The most complete developer experience.
                </p>
              </div>

              <div className="animate-fade-in-up delay-200 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-3" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      Collaborate on everything.
                    </h3>
                    <p className="text-muted-foreground">
                      From deployments to tasks, work with your team every step of the way.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Chat Interface Mockup */}
            <div className="animate-fade-in-up delay-300">
              <div className="bg-gradient-glass backdrop-blur-sm rounded-2xl border border-primary/20 p-8 shadow-cosmic">
                {/* Chat Header */}
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-primary/20">
                  <div className="w-8 h-8 bg-gradient-cosmic rounded-lg flex items-center justify-center text-sm font-bold">
                    D
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Core Team</h4>
                    <p className="text-sm text-muted-foreground">3 members online</p>
                  </div>
                </div>

                {/* Messages */}
                <div className="space-y-4">
                  {messages.map((msg, index) => (
                    <div 
                      key={msg.id} 
                      className="flex items-start gap-3 animate-fade-in-up"
                      style={{ animationDelay: `${400 + index * 100}ms` }}
                    >
                      <div className="w-8 h-8 bg-gradient-cosmic rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                        {msg.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-foreground text-sm">
                            {msg.user}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {msg.time}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground break-words">
                          {msg.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input */}
                <div className="mt-6 pt-4 border-t border-primary/20">
                  <div className="bg-muted/50 rounded-lg px-4 py-3">
                    <p className="text-sm text-muted-foreground">
                      Type a message...
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};