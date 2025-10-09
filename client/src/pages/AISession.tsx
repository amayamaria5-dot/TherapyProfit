import { useLocation } from "wouter";
import ChatInterface from "@/components/ChatInterface";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function AISession() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b p-4">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation('/')}
            data-testid="button-back-home"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-xl font-semibold">AI Counsellor Session</h1>
            <p className="text-sm text-muted-foreground">Your conversation is private and secure</p>
          </div>
        </div>
      </header>
      <div className="max-w-5xl mx-auto py-6 px-4">
        <ChatInterface sessionType="ai" sessionCost={29} />
      </div>
    </div>
  );
}
