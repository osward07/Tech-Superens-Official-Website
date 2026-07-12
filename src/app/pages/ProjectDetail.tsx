import { useParams, Link, Navigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { ArrowLeft, Calendar, Users, Clock, ExternalLink } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function ProjectDetail() {
  const { projects } = useContent();
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/portfolio">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Button>
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Badge variant="secondary">{project.category}</Badge>
            {project.client && <span className="text-muted-foreground">• {project.client}</span>}
            <span className="text-muted-foreground">• {project.date}</span>
          </div>
          <h1 className="mb-6">{project.title}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl">{project.summary}</p>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Featured Image */}
              <div className="rounded-lg overflow-hidden shadow-xl">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto"
                />
              </div>

              {/* Problem */}
              <div>
                <h2 className="mb-4">The Challenge</h2>
                <p className="text-muted-foreground">{project.problem}</p>
              </div>

              {/* Solution */}
              <div>
                <h2 className="mb-4">Our Solution</h2>
                <p className="text-muted-foreground">{project.solution}</p>
              </div>

              {/* Technology Stack */}
              <div>
                <h2 className="mb-4">Technology Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Results */}
              <div className="bg-primary/5 p-8 rounded-lg border border-border">
                <h2 className="mb-4">Results & Impact</h2>
                <p className="text-muted-foreground">{project.results}</p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Project Info Card */}
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p>{project.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Timeline</p>
                      <p>{project.timeline}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Team Size</p>
                      <p>{project.teamSize}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* CTA Card */}
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="pt-6">
                  <h3 className="mb-3">Want Similar Results?</h3>
                  <p className="text-sm opacity-90 mb-6">
                    Let's discuss how we can help your business achieve its goals.
                  </p>
                  <Link to="/contact">
                    <Button variant="secondary" className="w-full">
                      Get in Touch
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Share */}
              <Card>
                <CardContent className="pt-6">
                  <h4 className="mb-3">Share This Project</h4>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      Facebook
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      LinkedIn
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* More Projects */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">More Projects</h2>
            <p className="text-muted-foreground">Explore other case studies</p>
          </div>
          <div className="text-center">
            <Link to="/portfolio">
              <Button size="lg">
                View All Projects
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}