import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProjectCardProps {
  id: string;
  title: string;
  client?: string;
  category: string;
  summary: string;
  tech: string[];
  image: string;
}

export function ProjectCard({ id, title, client, category, summary, tech, image }: ProjectCardProps) {
  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
      <CardHeader className="p-0">
        <div className="aspect-video w-full overflow-hidden rounded-t-lg bg-muted">
          <ImageWithFallback
            src={image}
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 pt-6">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="secondary">{category}</Badge>
          {client && <span className="text-sm text-muted-foreground">• {client}</span>}
        </div>
        <CardTitle className="mb-3">{title}</CardTitle>
        <p className="text-sm text-muted-foreground mb-4">{summary}</p>
        <div className="flex flex-wrap gap-2">
          {tech.slice(0, 3).map((t) => (
            <Badge key={t} variant="outline" className="text-xs">
              {t}
            </Badge>
          ))}
          {tech.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{tech.length - 3} more
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Link to={`/portfolio/${id}`} className="w-full">
          <Button variant="ghost" className="w-full group">
            View Case Study
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}