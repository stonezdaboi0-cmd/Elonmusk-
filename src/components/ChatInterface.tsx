import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Send, Loader2, Gift, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChatMessage } from "./ChatMessage";
import { useChat } from "@/hooks/useChat";
import { cn } from "@/lib/utils";

export function ChatInterface() {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [email, setEmail] = useState("");
  const [showEmailForm, setShowEmailForm] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { messages, isLoading, hasQualified, isSaving, sendMessage, startChat, saveParticipant } = useChat();
  const [hasStarted, setHasStarted] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleStart = async () => {
    setHasStarted(true);
    await startChat();
    inputRef.current?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const message = input.trim();
    setInput("");
    await sendMessage(message);
  };

  const handleClaim = () => {
    setShowEmailForm(true);
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    const success = await saveParticipant(email.trim());
    if (success) {
      setShowEmailForm(false);
      navigate("/catalog");
    }
  };

  if (!hasStarted) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] gap-6 p-8">
        <div className="glass-card p-8 text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <Gift className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Ready to Win?</h3>
          <p className="text-muted-foreground text-sm mb-6">
            Answer a few quick questions to qualify for your chance to win a brand new Tesla Model 3!
          </p>
          <Button
            onClick={handleStart}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 shadow-glow hover:shadow-glow transition-all"
          >
            Start Qualification
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <ChatMessage key={index} role={message.role} content={message.content} />
        ))}
        {isLoading && messages[messages.length - 1]?.role === "user" && (
          <div className="flex gap-3 animate-fade-in">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center">
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
            <div className="bg-card border border-border rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Email collection form when qualified */}
      {hasQualified && !showEmailForm && (
        <div className="p-4 border-t border-border animate-scale-in">
          <Button
            onClick={handleClaim}
            className="w-full bg-gradient-to-r from-primary to-tesla-glow text-primary-foreground font-bold py-6 text-lg shadow-glow hover:shadow-[0_0_60px_hsl(354_85%_48%/0.5)] transition-all"
          >
            <Gift className="w-5 h-5 mr-2" />
            Claim Your Prize!
          </Button>
        </div>
      )}

      {/* Email form */}
      {showEmailForm && (
        <div className="p-4 border-t border-border animate-scale-in">
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div className="text-center mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold">Almost there!</h4>
              <p className="text-sm text-muted-foreground">Enter your email to complete your entry</p>
            </div>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="bg-secondary border-border focus:border-primary"
            />
            <Button
              type="submit"
              disabled={!email.trim() || isSaving}
              className="w-full bg-gradient-to-r from-primary to-tesla-glow text-primary-foreground font-bold py-6 text-lg shadow-glow transition-all"
            >
              {isSaving ? (
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
              ) : (
                <Gift className="w-5 h-5 mr-2" />
              )}
              {isSaving ? "Registering..." : "Complete Entry"}
            </Button>
          </form>
        </div>
      )}

      {/* Input area */}
      <form
        onSubmit={handleSubmit}
        className={cn(
          "p-4 border-t border-border",
          hasQualified && "opacity-50 pointer-events-none"
        )}
      >
        <div className="flex gap-3">
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your answer..."
            disabled={isLoading || hasQualified}
            className="flex-1 bg-secondary border-border focus:border-primary focus:ring-primary/20"
          />
          <Button
            type="submit"
            disabled={!input.trim() || isLoading || hasQualified}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-4"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
