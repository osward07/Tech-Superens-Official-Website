import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { X } from 'lucide-react';
import { TechStack } from '../../context/ContentContext';

interface TechStackFormProps {
  techStack: TechStack;
  onSubmit: (techStack: TechStack) => void;
  onCancel: () => void;
}

export function TechStackForm({ techStack, onSubmit, onCancel }: TechStackFormProps) {
  const [formData, setFormData] = useState<TechStack>(techStack);
  const [inputs, setInputs] = useState({ frontend: '', backend: '', tools: '' });

  const handleAdd = (category: keyof TechStack) => {
    const value = inputs[category].trim();
    if (value && !formData[category].includes(value)) {
      setFormData({
        ...formData,
        [category]: [...formData[category], value],
      });
      setInputs({ ...inputs, [category]: '' });
    }
  };

  const handleRemove = (category: keyof TechStack, item: string) => {
    setFormData({
      ...formData,
      [category]: formData[category].filter((i) => i !== item),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Frontend */}
      <div className="space-y-2">
        <Label htmlFor="frontend">Frontend Technologies</Label>
        <div className="flex gap-2">
          <Input
            id="frontend"
            value={inputs.frontend}
            onChange={(e) => setInputs({ ...inputs, frontend: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAdd('frontend');
              }
            }}
            placeholder="Add technology and press Enter"
          />
          <Button type="button" onClick={() => handleAdd('frontend')}>
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {formData.frontend.map((tech) => (
            <Badge key={tech} variant="secondary" className="gap-1">
              {tech}
              <button
                type="button"
                onClick={() => handleRemove('frontend', tech)}
                className="ml-1 hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      </div>

      {/* Backend */}
      <div className="space-y-2">
        <Label htmlFor="backend">Backend & Database</Label>
        <div className="flex gap-2">
          <Input
            id="backend"
            value={inputs.backend}
            onChange={(e) => setInputs({ ...inputs, backend: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAdd('backend');
              }
            }}
            placeholder="Add technology and press Enter"
          />
          <Button type="button" onClick={() => handleAdd('backend')}>
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {formData.backend.map((tech) => (
            <Badge key={tech} variant="secondary" className="gap-1">
              {tech}
              <button
                type="button"
                onClick={() => handleRemove('backend', tech)}
                className="ml-1 hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      </div>

      {/* Tools */}
      <div className="space-y-2">
        <Label htmlFor="tools">Tools & Platforms</Label>
        <div className="flex gap-2">
          <Input
            id="tools"
            value={inputs.tools}
            onChange={(e) => setInputs({ ...inputs, tools: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAdd('tools');
              }
            }}
            placeholder="Add tool and press Enter"
          />
          <Button type="button" onClick={() => handleAdd('tools')}>
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {formData.tools.map((tech) => (
            <Badge key={tech} variant="secondary" className="gap-1">
              {tech}
              <button
                type="button"
                onClick={() => handleRemove('tools', tech)}
                className="ml-1 hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-4 border-t">
        <Button type="submit" className="flex-1">
          Update Tech Stack
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
      </div>
    </form>
  );
}
