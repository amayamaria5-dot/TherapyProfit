import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Sparkles, Heart, Calendar } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { Session } from "@shared/schema";

export default function SessionHistory() {
  const [, setLocation] = useLocation();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const response = await apiRequest("GET", "/api/sessions");
      const data = await response.json();
      setSessions(data);
    } catch (error) {
      console.error("Failed to fetch sessions:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string | Date) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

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
            <h1 className="text-xl font-semibold">Session History</h1>
            <p className="text-sm text-muted-foreground">View your past counselling sessions</p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto py-12 px-4">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
          </div>
        ) : sessions.length === 0 ? (
          <Card className="p-12 text-center">
            <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No Sessions Yet</h3>
            <p className="text-muted-foreground mb-6">
              Start your wellness journey by booking your first session
            </p>
            <Button onClick={() => setLocation('/')}>
              Browse Counsellors
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {sessions.map((session) => (
              <Card key={session.id} className="p-6 hover-elevate transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      session.type === 'ai' ? 'bg-chart-3/10' : 'bg-chart-4/10'
                    }`}>
                      {session.type === 'ai' ? (
                        <Sparkles className={`h-5 w-5 ${session.type === 'ai' ? 'text-chart-3' : 'text-chart-4'}`} />
                      ) : (
                        <Heart className={`h-5 w-5 ${session.type === 'ai' ? 'text-chart-3' : 'text-chart-4'}`} />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold">
                        {session.type === 'ai' ? 'AI Counsellor' : 'Human Counsellor'} Session
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(session.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant={session.status === 'completed' ? 'secondary' : 'default'}
                      className="mb-2"
                    >
                      {session.status}
                    </Badge>
                    <div className="text-sm font-semibold">${session.price}</div>
                  </div>
                </div>

                {session.type === 'human' && session.scheduledDate && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <Calendar className="h-4 w-4" />
                    <span>
                      Scheduled: {session.scheduledDate} at {session.scheduledTime}
                    </span>
                  </div>
                )}

                {session.type === 'ai' && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setLocation(`/ai-session?sessionId=${session.id}`)}
                    data-testid={`button-resume-${session.id}`}
                  >
                    {session.status === 'active' ? 'Resume Session' : 'View Transcript'}
                  </Button>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
