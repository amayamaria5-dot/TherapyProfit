import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react";

interface BookingCalendarProps {
  counsellor: {
    name: string;
    title: string;
    image: string;
    price: number;
  };
  onBookSlot: (date: string, time: string) => void;
}

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", 
  "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
];

export default function BookingCalendar({ counsellor, onBookSlot }: BookingCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date;
  });

  const handleBook = () => {
    if (selectedDate !== null && selectedTime) {
      onBookSlot(days[selectedDate].toLocaleDateString(), selectedTime);
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={counsellor.image} alt={counsellor.name} />
            <AvatarFallback>{counsellor.name[0]}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold">{counsellor.name}</h3>
            <p className="text-sm text-muted-foreground">{counsellor.title}</p>
          </div>
        </div>
        <Badge variant="secondary" className="text-sm">
          ${counsellor.price}/session
        </Badge>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold">Select Date</h4>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {days.map((day, index) => (
            <Button
              key={index}
              variant={selectedDate === index ? "default" : "outline"}
              onClick={() => setSelectedDate(index)}
              className="flex flex-col h-auto p-2"
              data-testid={`button-date-${index}`}
            >
              <span className="text-xs">{day.toLocaleDateString('en-US', { weekday: 'short' })}</span>
              <span className="text-lg font-semibold">{day.getDate()}</span>
            </Button>
          ))}
        </div>
      </div>

      {selectedDate !== null && (
        <div className="mb-6">
          <h4 className="font-semibold mb-4 flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Available Times
          </h4>
          <div className="grid grid-cols-4 gap-2">
            {timeSlots.map((time) => (
              <Button
                key={time}
                variant={selectedTime === time ? "default" : "outline"}
                onClick={() => setSelectedTime(time)}
                className="text-sm"
                data-testid={`button-time-${time.replace(/\s/g, '-')}`}
              >
                {time}
              </Button>
            ))}
          </div>
        </div>
      )}

      {selectedDate !== null && selectedTime && (
        <div className="border-t pt-6 mt-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Total Cost</p>
              <p className="text-2xl font-bold">${counsellor.price}</p>
            </div>
            <Button size="lg" onClick={handleBook} data-testid="button-confirm-booking">
              Confirm Booking
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
