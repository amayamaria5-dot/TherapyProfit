import { useEffect, useState } from "react";
import { useLocation, useParams } from "wouter";
import BookingCalendar from "@/components/BookingCalendar";
import PaymentForm from "@/components/PaymentForm";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { Counsellor } from "@shared/schema";

export default function Booking() {
  const [, setLocation] = useLocation();
  const { id } = useParams();
  const [counsellor, setCounsellor] = useState<Counsellor | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState<{ date: string; time: string } | null>(null);
  const [paymentComplete, setPaymentComplete] = useState(false);

  useEffect(() => {
    if (id) {
      fetchCounsellor(id);
    }
  }, [id]);

  const fetchCounsellor = async (counsellorId: string) => {
    try {
      const response = await apiRequest("GET", `/api/counsellors/${counsellorId}`);
      const data = await response.json();
      setCounsellor(data);
    } catch (error) {
      console.error("Failed to fetch counsellor:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookSlot = (date: string, time: string) => {
    setSelectedSlot({ date, time });
  };

  const handlePaymentSuccess = async () => {
    if (!selectedSlot || !counsellor) return;

    try {
      // Create a session record
      await apiRequest("POST", "/api/sessions", {
        type: 'human',
        counsellorId: counsellor.id,
        price: counsellor.price,
        status: 'scheduled',
        scheduledDate: selectedSlot.date,
        scheduledTime: selectedSlot.time,
      });

      setPaymentComplete(true);
      setTimeout(() => {
        setLocation('/session-history');
      }, 2000);
    } catch (error) {
      console.error("Failed to create session:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!counsellor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8">
          <h2 className="text-xl font-semibold mb-2">Counsellor Not Found</h2>
          <p className="text-muted-foreground mb-4">The counsellor you're looking for doesn't exist.</p>
          <Button onClick={() => setLocation('/')}>Browse Counsellors</Button>
        </Card>
      </div>
    );
  }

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
            <h1 className="text-xl font-semibold">Book Your Session</h1>
            <p className="text-sm text-muted-foreground">
              {selectedSlot ? 'Complete Payment' : 'Select a date and time that works for you'}
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto py-12 px-4">
        {paymentComplete ? (
          <Card className="p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-chart-2/10 mb-4">
              <svg className="h-8 w-8 text-chart-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold mb-2">Booking Confirmed!</h3>
            <p className="text-muted-foreground mb-2">
              Your session with {counsellor.name} is scheduled for
            </p>
            <p className="text-lg font-semibold mb-6">
              {selectedSlot?.date} at {selectedSlot?.time}
            </p>
            <p className="text-sm text-muted-foreground">
              Redirecting to your session history...
            </p>
          </Card>
        ) : !selectedSlot ? (
          <BookingCalendar
            counsellor={{
              name: counsellor.name,
              title: counsellor.title,
              image: counsellor.image,
              price: counsellor.price
            }}
            onBookSlot={handleBookSlot}
          />
        ) : (
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-2">Selected Appointment</h3>
              <p className="text-muted-foreground">
                {counsellor.name} on {selectedSlot.date} at {selectedSlot.time}
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedSlot(null)}
                className="mt-2"
              >
                Change Time
              </Button>
            </Card>
            
            <PaymentForm
              amount={counsellor.price}
              sessionType="human"
              counsellorId={counsellor.id}
              onSuccess={handlePaymentSuccess}
            />
          </div>
        )}
      </div>
    </div>
  );
}
