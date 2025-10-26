import { useState } from "react";
import { useLocation } from "wouter";
import PaymentForm from "@/components/PaymentForm";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function AISessionPurchase() {
  const [, setLocation] = useLocation();
  const [paymentComplete, setPaymentComplete] = useState(false);

  const handlePaymentSuccess = () => {
    setPaymentComplete(true);
    setTimeout(() => {
      setLocation('/ai-session');
    }, 1500);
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
            <h1 className="text-xl font-semibold">Complete Your Purchase</h1>
            <p className="text-sm text-muted-foreground">AI Counsellor Session - $29</p>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto py-12 px-4">
        <div className="grid gap-6">
          <Card className="p-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-xl bg-chart-3/10">
                <Sparkles className="h-6 w-6 text-chart-3" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold mb-2">AI Counsellor Session</h2>
                <p className="text-muted-foreground mb-4">
                  Get instant, empathetic support from our AI counsellor trained in evidence-based therapeutic techniques.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <svg className="h-5 w-5 text-chart-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Immediate response, no waiting</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="h-5 w-5 text-chart-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Privacy-focused conversations</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="h-5 w-5 text-chart-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Available 24/7</span>
                  </li>
                </ul>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">$29</div>
                <div className="text-sm text-muted-foreground">per session</div>
              </div>
            </div>
          </Card>

          {!paymentComplete ? (
            <PaymentForm
              amount={29}
              sessionType="ai"
              onSuccess={handlePaymentSuccess}
            />
          ) : (
            <Card className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-chart-2/10 mb-4">
                <svg className="h-8 w-8 text-chart-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Payment Successful!</h3>
              <p className="text-muted-foreground">Redirecting you to your session...</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
