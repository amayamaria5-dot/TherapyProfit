import SessionTypeCard from '../SessionTypeCard'
import { Sparkles } from 'lucide-react'

export default function SessionTypeCardExample() {
  return (
    <div className="max-w-md">
      <SessionTypeCard
        title="AI Counsellor"
        description="Instant support powered by advanced AI trained in therapeutic techniques"
        price="$29"
        badge="Available 24/7"
        icon={Sparkles}
        features={[
          "Immediate response, no waiting",
          "Privacy-focused conversations",
          "Evidence-based therapeutic approaches",
          "Available anytime, anywhere"
        ]}
        variant="ai"
        onSelect={() => console.log('AI counsellor selected')}
      />
    </div>
  )
}
