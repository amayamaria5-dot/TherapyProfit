import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";

interface SessionTypeCardProps {
  title: string;
  description: string;
  price: string;
  badge?: string;
  icon: LucideIcon;
  features: string[];
  variant?: "ai" | "human";
  onSelect: () => void;
}

export default function SessionTypeCard({
  title,
  description,
  price,
  badge,
  icon: Icon,
  features,
  variant = "ai",
  onSelect,
}: SessionTypeCardProps) {
  return (
    <Card className="p-8 hover-elevate transition-all duration-300 flex flex-col h-full">
      <div className="flex items-start justify-between mb-6">
        <div className={`p-3 rounded-xl ${variant === "ai" ? "bg-chart-3/10" : "bg-chart-4/10"}`}>
          <Icon className={`h-8 w-8 ${variant === "ai" ? "text-chart-3" : "text-chart-4"}`} />
        </div>
        {badge && (
          <Badge variant="secondary" className="text-xs">
            {badge}
          </Badge>
        )}
      </div>
      
      <h3 className="text-2xl font-semibold mb-3">{title}</h3>
      <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>
      
      <div className="mb-6">
        <div className="text-3xl font-bold mb-1">{price}</div>
        <div className="text-sm text-muted-foreground">per session</div>
      </div>

      <ul className="space-y-3 mb-8 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2 text-sm">
            <svg className="h-5 w-5 text-chart-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Button 
        onClick={onSelect}
        className="w-full"
        size="lg"
        data-testid={`button-select-${variant}`}
      >
        Choose {title}
      </Button>
    </Card>
  );
}
