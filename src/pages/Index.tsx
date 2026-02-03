import { HeroSection } from "@/components/HeroSection";
import { ChatInterface } from "@/components/ChatInterface";
import { SocialShare } from "@/components/SocialShare";
import { MessageCircle } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">T</span>
            </div>
            <span className="font-semibold text-lg">Tesla Giveaway</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Live Now</span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 pt-16">
        <HeroSection />

        {/* Chat section */}
        <section className="container mx-auto px-4 py-8 md:py-12">
          <div className="max-w-2xl mx-auto">
            {/* Chat card header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="font-semibold">Qualification Chat</h2>
                <p className="text-sm text-muted-foreground">
                  Complete the questions to qualify
                </p>
              </div>
              <div className="ml-auto">
                <SocialShare />
              </div>
            </div>

            {/* Chat interface */}
            <div className="glass-card border border-border rounded-2xl overflow-hidden min-h-[500px] flex flex-col">
              <ChatInterface />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 Tesla Giveaway. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
