import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import ChatInterface from "@/components/ChatInterface";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function AISession() {
  const [, setLocation] = useLocation();
  const [sessionId, setSessionId] = useState<string | undefined>();

  useEffect(() => {
    // Get session ID from URL query params if present
    const params = new URLSearchParams(window.location.search);
    const id = params.get('sessionId');
    if (id) {
      setSessionId(id);
    }
  }, []);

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
          <div className="flex-1">
            <h1 className="text-xl font-semibold">AI Counsellor Session</h1>
            <p className="text-sm text-muted-foreground">Your conversation is private and secure</p>
          </div>
          <Button
            variant="outline"
            onClick={() => setLocation('/session-history')}
            data-testid="button-session-history"
          >
            Session History
          </Button>
        </div>
      </header>
      <div className="max-w-5xl mx-auto py-6 px-4">
        <ChatInterface sessionType="ai" sessionCost={29} sessionId={sessionId} />
      </div>
    </div>
  );
}
