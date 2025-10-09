import BookingCalendar from '../BookingCalendar'
import counsellorImage from '@assets/stock_images/professional_female__a77a755c.jpg'

export default function BookingCalendarExample() {
  return (
    <div className="max-w-3xl">
      <BookingCalendar
        counsellor={{
          name: "Dr. Sarah Mitchell",
          title: "Licensed Clinical Psychologist",
          image: counsellorImage,
          price: 89
        }}
        onBookSlot={(date, time) => console.log(`Booked for ${date} at ${time}`)}
      />
    </div>
  )
}
