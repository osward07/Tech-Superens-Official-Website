import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { X } from 'lucide-react';
import { Service } from '../../context/ContentContext';

interface ServiceFormProps {
  service?: Service;
  onSubmit: (service: Omit<Service, 'id'>) => void;
  onCancel: () => void;
}

const iconOptions = [
  'Code2',
  'ShoppingCart',
  'Palette',
  'FileText',
  'Wrench',
  'TrendingUp',
  'Globe',
  'Smartphone',
  'Database',
  'Shield',
];

export function ServiceForm({ service, onSubmit, onCancel }: ServiceFormProps) {
  const [formData, setFormData] = useState<Omit<Service, 'id'>>({
    title: service?.title || '',
    description: service?.description || '',
    icon: service?.icon || 'Code2',
    deliverables: service?.deliverables || [],
  });

  const [deliverableInput, setDeliverableInput] = useState('');

  const handleAddDeliverable = () => {
    if (deliverableInput.trim() && !formData.deliverables.includes(deliverableInput.trim())) {
      setFormData({ ...formData, deliverables: [...formData.deliverables, deliverableInput.trim()] });
      setDeliverableInput('');
    }
  };

  const handleRemoveDeliverable = (deliverable: string) => {
    setFormData({ ...formData, deliverables: formData.deliverables.filter((d) => d !== deliverable) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Service Title *</Label>
        <Input
          id="title"
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description *</Label>
        <Textarea
          id="description"
          required
          rows={3}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="icon">Icon *</Label>
        <Select value={formData.icon} onValueChange={(value) => setFormData({ ...formData, icon: value })}>
          <SelectTrigger id="icon">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {iconOptions.map((icon) => (
              <SelectItem key={icon} value={icon}>
                {icon}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="deliverables">Key Deliverables *</Label>
        <div className="flex gap-2">
          <Input
            id="deliverables"
            value={deliverableInput}
            onChange={(e) => setDeliverableInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddDeliverable();
              }
            }}
            placeholder="Add deliverable and press Enter"
          />
          <Button type="button" onClick={handleAddDeliverable}>
            Add
          </Button>
        </div>
        <div className="space-y-2 mt-2">
          {formData.deliverables.map((deliverable) => (
            <div key={deliverable} className="flex items-center justify-between bg-secondary p-2 rounded">
              <span className="text-sm">{deliverable}</span>
              <button
                type="button"
                onClick={() => handleRemoveDeliverable(deliverable)}
                className="text-destructive hover:text-destructive/80"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-4 border-t">
        <Button type="submit" className="flex-1">
          {service ? 'Update Service' : 'Add Service'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
      </div>
    </form>
  );
}
