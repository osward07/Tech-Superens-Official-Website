import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Checkbox } from '../ui/checkbox';
import { Badge } from '../ui/badge';
import { X, Upload, Image as ImageIcon } from 'lucide-react';
import { Project } from '../../context/ContentContext';

interface ProjectFormProps {
  project?: Project;
  onSubmit: (project: Omit<Project, 'id'>) => void;
  onCancel: () => void;
}

export function ProjectForm({ project, onSubmit, onCancel }: ProjectFormProps) {
  const [formData, setFormData] = useState<Omit<Project, 'id'>>(({
    title: project?.title || '',
    client: project?.client || '',
    date: project?.date || '',
    category: project?.category || '',
    tech: project?.tech || [],
    summary: project?.summary || '',
    problem: project?.problem || '',
    solution: project?.solution || '',
    results: project?.results || '',
    timeline: project?.timeline || '',
    teamSize: project?.teamSize || '',
    image: project?.image || '',
    featured: project?.featured || false,
  }));

  const [techInput, setTechInput] = useState('');
  const [imagePreview, setImagePreview] = useState<string>(project?.image || '');

  const handleAddTech = () => {
    if (techInput.trim() && !formData.tech.includes(techInput.trim())) {
      setFormData({ ...formData, tech: [...formData.tech, techInput.trim()] });
      setTechInput('');
    }
  };

  const handleRemoveTech = (tech: string) => {
    setFormData({ ...formData, tech: formData.tech.filter((t) => t !== tech) });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
      }

      // Check file type
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        setFormData({ ...formData, image: base64String });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview('');
    setFormData({ ...formData, image: '' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.image) {
      alert('Please upload a project image');
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="title">Project Title *</Label>
          <Input
            id="title"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="client">Client Name (Optional)</Label>
          <Input
            id="client"
            value={formData.client}
            onChange={(e) => setFormData({ ...formData, client: e.target.value })}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="category">Category *</Label>
          <Input
            id="category"
            required
            placeholder="e.g., E-Commerce, Web App, Website"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="date">Date *</Label>
          <Input
            id="date"
            required
            placeholder="e.g., September 2024"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="summary">Summary *</Label>
        <Textarea
          id="summary"
          required
          rows={2}
          value={formData.summary}
          onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="problem">The Challenge *</Label>
        <Textarea
          id="problem"
          required
          rows={3}
          value={formData.problem}
          onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="solution">Our Solution *</Label>
        <Textarea
          id="solution"
          required
          rows={3}
          value={formData.solution}
          onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="results">Results & Impact *</Label>
        <Textarea
          id="results"
          required
          rows={2}
          value={formData.results}
          onChange={(e) => setFormData({ ...formData, results: e.target.value })}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="timeline">Timeline *</Label>
          <Input
            id="timeline"
            required
            placeholder="e.g., 8 weeks"
            value={formData.timeline}
            onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="teamSize">Team Size *</Label>
          <Input
            id="teamSize"
            required
            placeholder="e.g., 3 developers"
            value={formData.teamSize}
            onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="tech">Technology Stack *</Label>
        <div className="flex gap-2">
          <Input
            id="tech"
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddTech();
              }
            }}
            placeholder="Add technology and press Enter"
          />
          <Button type="button" onClick={handleAddTech}>
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {formData.tech.map((tech) => (
            <Badge key={tech} variant="secondary" className="gap-1">
              {tech}
              <button
                type="button"
                onClick={() => handleRemoveTech(tech)}
                className="ml-1 hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      </div>

      {/* Image Upload Section */}
      <div className="space-y-2">
        <Label htmlFor="image">Project Image / Thumbnail *</Label>
        
        {!imagePreview ? (
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
            <input
              type="file"
              id="image"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <label htmlFor="image" className="cursor-pointer">
              <ImageIcon className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-sm mb-2">Click to upload project image</p>
              <p className="text-xs text-muted-foreground">PNG, JPG, WEBP up to 5MB</p>
              <Button type="button" className="mt-4" onClick={() => document.getElementById('image')?.click()}>
                <Upload className="mr-2 h-4 w-4" />
                Upload Image
              </Button>
            </label>
          </div>
        ) : (
          <div className="relative border border-border rounded-lg overflow-hidden">
            <img
              src={imagePreview}
              alt="Project preview"
              className="w-full h-64 object-cover"
            />
            <div className="absolute top-2 right-2 flex gap-2">
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={handleRemoveImage}
              >
                <X className="h-4 w-4 mr-1" />
                Remove
              </Button>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => document.getElementById('image')?.click()}
              >
                <Upload className="h-4 w-4 mr-1" />
                Change
              </Button>
            </div>
            <input
              type="file"
              id="image"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>
        )}
        <p className="text-xs text-muted-foreground">
          Upload a screenshot or thumbnail of the completed project
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="featured"
          checked={formData.featured}
          onCheckedChange={(checked) => setFormData({ ...formData, featured: checked as boolean })}
        />
        <Label htmlFor="featured" className="cursor-pointer">
          Feature this project on the homepage
        </Label>
      </div>

      <div className="flex gap-3 pt-4 border-t">
        <Button type="submit" className="flex-1">
          {project ? 'Update Project' : 'Add Project'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
      </div>
    </form>
  );
}
