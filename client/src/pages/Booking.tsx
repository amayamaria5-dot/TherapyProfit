import { useLocation } from "wouter";
import BookingCalendar from "@/components/BookingCalendar";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import counsellorImage from "@assets/stock_images/professional_female__a77a755c.jpg";

export default function Booking() {
  const [, setLocation] = useLocation();

  const handleBookSlot = (date: string, time: string) => {
    console.log(`Booking confirmed for ${date} at ${time}`);
    alert(`Booking confirmed for ${date} at ${time}! Proceeding to payment...`);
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
            <h1 className="text-xl font-semibold">Book Your Session</h1>
            <p className="text-sm text-muted-foreground">Select a date and time that works for you</p>
          </div>
        </div>
      </header>
      <div className="max-w-4xl mx-auto py-12 px-4">
        <BookingCalendar
          counsellor={{
            name: "Dr. Sarah Mitchell",
            title: "Licensed Clinical Psychologist",
            image: counsellorImage,
            price: 89
          }}
          onBookSlot={handleBookSlot}
        />
      </div>
    </div>
  );
}
