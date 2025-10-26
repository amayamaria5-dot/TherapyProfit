import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

// Using javascript_stripe blueprint
const stripePromise = import.meta.env.VITE_STRIPE_PUBLIC_KEY 
  ? loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY)
  : null;

interface PaymentFormInnerProps {
  onSuccess: () => void;
  amount: number;
}

function PaymentFormInner({ onSuccess, amount }: PaymentFormInnerProps) {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin + '/session-success',
      },
      redirect: 'if_required',
    });

    setIsProcessing(false);

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Payment Successful",
        description: "Your session has been confirmed!",
      });
      onSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      <Button 
        type="submit" 
        disabled={!stripe || isProcessing}
        className="w-full"
        size="lg"
        data-testid="button-confirm-payment"
      >
        {isProcessing ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Processing...
          </>
        ) : (
          `Pay $${amount}`
        )}
      </Button>
    </form>
  );
}

interface PaymentFormProps {
  amount: number;
  sessionType: 'ai' | 'human';
  counsellorId?: string;
  onSuccess: () => void;
}

export default function PaymentForm({ amount, sessionType, counsellorId, onSuccess }: PaymentFormProps) {
  const [clientSecret, setClientSecret] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
      setError("Payment system not configured. Please add Stripe keys.");
      return;
    }

    // Create PaymentIntent as soon as the component loads
    apiRequest("POST", "/api/create-payment-intent", { 
      amount,
      sessionType,
      counsellorId 
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
          toast({
            title: "Payment Setup Failed",
            description: data.error,
            variant: "destructive",
          });
        } else {
          setClientSecret(data.clientSecret);
        }
      })
      .catch((err) => {
        setError("Failed to initialize payment");
        toast({
          title: "Payment Setup Failed",
          description: "Could not connect to payment service",
          variant: "destructive",
        });
      });
  }, [amount, sessionType, counsellorId]);

  if (error) {
    return (
      <Card className="p-6">
        <div className="text-center">
          <p className="text-muted-foreground">{error}</p>
        </div>
      </Card>
    );
  }

  if (!clientSecret || !stripePromise) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <Elements stripe={stripePromise} options={{ clientSecret }}>
        <PaymentFormInner onSuccess={onSuccess} amount={amount} />
      </Elements>
    </Card>
  );
}
