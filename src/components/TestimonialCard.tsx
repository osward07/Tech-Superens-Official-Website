import { Card, CardContent } from './ui/card';
import { Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TestimonialCardProps {
  name: string;
  position: string;
  company: string;
  content: string;
  rating: number;
  image: string;
}

export function TestimonialCard({ name, position, company, content, rating, image }: TestimonialCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="pt-6">
        {/* Rating */}
        <div className="flex gap-1 mb-4">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          ))}
        </div>

        {/* Content */}
        <p className="text-muted-foreground mb-6 italic">&quot;{content}&quot;</p>

        {/* Author */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-muted flex-shrink-0">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=200"
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="font-semibold">{name}</p>
            <p className="text-sm text-muted-foreground">
              {position}, {company}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
