import CounsellorCard from '../CounsellorCard'
import counsellorImage from '@assets/stock_images/professional_female__a77a755c.jpg'

export default function CounsellorCardExample() {
  return (
    <div className="max-w-md">
      <CounsellorCard
        name="Dr. Sarah Mitchell"
        title="Licensed Clinical Psychologist"
        image={counsellorImage}
        specialties={["Anxiety", "Depression", "Relationships"]}
        rating={4.9}
        reviewCount={127}
        bio="Specialized in cognitive behavioral therapy with 10+ years helping clients overcome anxiety and build resilience."
        available={true}
        onBook={() => console.log('Booking Dr. Sarah Mitchell')}
      />
    </div>
  )
}
