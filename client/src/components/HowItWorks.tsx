import { Card } from "@/components/ui/card";
import { UserCircle, Calendar, MessageSquare, Shield } from "lucide-react";

const steps = [
  {
    icon: UserCircle,
    title: "Choose Your Counsellor",
    description: "Select AI-powered instant support or book with a licensed professional therapist.",
  },
  {
    icon: Calendar,
    title: "Book a Session",
    description: "Pick a time that works for you. AI sessions start instantly, human sessions scheduled to your calendar.",
  },
  {
    icon: MessageSquare,
    title: "Start Your Journey",
    description: "Connect in a safe, private environment and get the support you need.",
  },
  {
    icon: Shield,
    title: "Your Privacy Protected",
    description: "All sessions are encrypted and confidential. Your mental health journey is completely private.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Getting professional support is simple. Start your wellness journey in just a few steps.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="p-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 mb-6">
                <step.icon className="h-8 w-8 text-primary" />
              </div>
              <div className="mb-3 text-sm font-semibold text-primary">Step {index + 1}</div>
              <h3 className="text-lg font-semibold mb-3">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
