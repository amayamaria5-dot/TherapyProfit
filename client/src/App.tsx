import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import AISession from "@/pages/AISession";
import AISessionPurchase from "@/pages/AISessionPurchase";
import Booking from "@/pages/Booking";
import SessionHistory from "@/pages/SessionHistory";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/ai-purchase" component={AISessionPurchase} />
      <Route path="/ai-session" component={AISession} />
      <Route path="/booking/:id?" component={Booking} />
      <Route path="/session-history" component={SessionHistory} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
