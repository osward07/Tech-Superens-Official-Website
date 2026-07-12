import { Code2, ShoppingCart, Palette, FileText, Wrench, TrendingUp, LucideIcon } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

const iconMap: Record<string, LucideIcon> = {
  Code2,
  ShoppingCart,
  Palette,
  FileText,
  Wrench,
  TrendingUp,
};

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
}

export function ServiceCard({ title, description, icon, deliverables }: ServiceCardProps) {
  const Icon = iconMap[icon] || Code2;

  return (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <p className="text-sm">Key Deliverables:</p>
          <div className="flex flex-wrap gap-2">
            {deliverables.map((item) => (
              <Badge key={item} variant="secondary" className="text-xs">
                {item}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
