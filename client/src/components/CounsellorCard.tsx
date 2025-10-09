import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

interface CounsellorCardProps {
  name: string;
  title: string;
  image: string;
  specialties: string[];
  rating: number;
  reviewCount: number;
  bio: string;
  available: boolean;
  onBook: () => void;
}

export default function CounsellorCard({
  name,
  title,
  image,
  specialties,
  rating,
  reviewCount,
  bio,
  available,
  onBook,
}: CounsellorCardProps) {
  return (
    <Card className="p-6 hover-elevate transition-all duration-300">
      <div className="flex items-start gap-4 mb-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src={image} alt={name} />
          <AvatarFallback>{name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-semibold text-lg">{name}</h3>
            {available && (
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-status-online"></div>
                <span className="text-xs text-muted-foreground">Available</span>
              </div>
            )}
          </div>
          <p className="text-sm text-muted-foreground mb-2">{title}</p>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
            <span className="text-sm font-medium">{rating}</span>
            <span className="text-sm text-muted-foreground">({reviewCount} reviews)</span>
          </div>
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{bio}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {specialties.map((specialty, index) => (
          <Badge key={index} variant="secondary" className="text-xs">
            {specialty}
          </Badge>
        ))}
      </div>

      <Button 
        onClick={onBook}
        className="w-full"
        data-testid={`button-book-${name.toLowerCase().replace(/\s+/g, '-')}`}
      >
        Book Session
      </Button>
    </Card>
  );
}
