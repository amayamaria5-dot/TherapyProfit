import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Hero from "@/components/Hero";
import SessionTypeCard from "@/components/SessionTypeCard";
import CounsellorCard from "@/components/CounsellorCard";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Sparkles, Heart, ArrowRight, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import type { Counsellor } from "@shared/schema";

export default function Home() {
  const [, setLocation] = useLocation();
  const [sessionTypeShown, setSessionTypeShown] = useState(false);
  const [counsellors, setCounsellors] = useState<Counsellor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCounsellors();
  }, []);

  const fetchCounsellors = async () => {
    try {
      const response = await apiRequest("GET", "/api/counsellors");
      const data = await response.json();
      setCounsellors(data);
    } catch (error) {
      console.error("Failed to fetch counsellors:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleGetStarted = () => {
    setSessionTypeShown(true);
    document.getElementById('session-types')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-primary/10">
              <Heart className="h-6 w-6 text-primary" />
            </div>
            <span className="text-xl font-bold">MindWell</span>
          </div>
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              onClick={() => setLocation('/session-history')}
              data-testid="button-session-history"
            >
              <Calendar className="mr-2 h-4 w-4" />
              My Sessions
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <Hero onGetStarted={handleGetStarted} />

      <section id="session-types" className="py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-4">Choose Your Path</Badge>
            <h2 className="text-4xl font-bold mb-4">Select Your Counsellor Type</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Whether you need instant AI support or prefer a human connection, we have the right option for you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <SessionTypeCard
              title="AI Counsellor"
              description="Instant support powered by advanced AI trained in therapeutic techniques and empathetic conversation."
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
              onSelect={() => setLocation('/ai-purchase')}
            />
            <SessionTypeCard
              title="Human Counsellor"
              description="Connect with licensed professional therapists who provide personalized, expert care."
              price="$89"
              badge="Licensed Professionals"
              icon={Heart}
              features={[
                "Licensed, experienced therapists",
                "Personalized treatment plans",
                "Deep, meaningful connections",
                "Video or chat sessions"
              ]}
              variant="human"
              onSelect={() => {
                document.getElementById('counsellors')?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
          </div>
        </div>
      </section>

      <section id="counsellors" className="py-24 bg-muted/30 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-4">Our Professionals</Badge>
            <h2 className="text-4xl font-bold mb-4">Meet Our Licensed Counsellors</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Connect with experienced therapists who specialize in various areas of mental health.
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {counsellors.map((counsellor) => (
                <CounsellorCard
                  key={counsellor.id}
                  name={counsellor.name}
                  title={counsellor.title}
                  image={counsellor.image}
                  specialties={counsellor.specialties}
                  rating={counsellor.rating / 10}
                  reviewCount={counsellor.reviewCount}
                  bio={counsellor.bio}
                  available={counsellor.available === 1}
                  onBook={() => setLocation(`/booking/${counsellor.id}`)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <HowItWorks />
      <Testimonials />

      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 opacity-90">
            Take the first step towards better mental health today. Choose AI or human support.
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={handleGetStarted}
            className="text-lg px-8"
            data-testid="button-footer-get-started"
          >
            Get Started Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      <footer className="py-12 border-t">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <Heart className="h-5 w-5 text-primary" />
              </div>
              <span className="font-semibold">MindWell</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>256-bit encryption</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                <span>HIPAA compliant</span>
              </div>
              <span>© 2024 MindWell. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
