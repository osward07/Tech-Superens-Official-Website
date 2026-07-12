import { Link } from 'react-router-dom';
import { ServiceCard } from '../components/ServiceCard';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ArrowRight, Check } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export function Services() {
  const { services, techStack } = useContent();

  const packages = [
    {
      name: 'Starter',
      price: '₱50,000 - ₱100,000',
      description: 'Perfect for small businesses and startups',
      features: [
        'Up to 5 pages',
        'Responsive design',
        'Contact form',
        'Basic SEO setup',
        'Mobile-optimized',
        '1 month support',
      ],
      popular: false,
    },
    {
      name: 'Professional',
      price: '₱100,000 - ₱250,000',
      description: 'Ideal for growing businesses',
      features: [
        'Up to 15 pages',
        'Custom design',
        'CMS integration',
        'Advanced SEO',
        'Analytics setup',
        'E-commerce (optional)',
        '3 months support',
      ],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: '₱250,000+',
      description: 'For complex web applications',
      features: [
        'Unlimited pages',
        'Custom web app',
        'API development',
        'Database design',
        'Third-party integrations',
        'Performance optimization',
        '6 months support',
      ],
      popular: false,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-6">Web Development Services</h1>
            <p className="text-lg text-muted-foreground mb-8">
              From simple websites to complex web applications, we deliver custom solutions 
              built with modern technologies that drive results for your business.
            </p>
            <Link to="/contact">
              <Button size="lg">
                Inquire Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">What We Offer</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive web development services tailored to your needs
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Our Technology Stack</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We use modern, battle-tested technologies to build fast, scalable, and maintainable applications
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <h3 className="mb-4">Frontend</h3>
                <div className="flex flex-wrap gap-2">
                  {techStack.frontend.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="mb-4">Backend & Database</h3>
                <div className="flex flex-wrap gap-2">
                  {techStack.backend.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="mb-4">Tools & Platforms</h3>
                <div className="flex flex-wrap gap-2">
                  {techStack.tools.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Indicative Pricing</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Transparent pricing to help you budget. Final cost depends on specific requirements.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <Card key={pkg.name} className={`relative ${pkg.popular ? 'border-primary shadow-lg' : ''}`}>
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                  </div>
                )}
                <CardContent className="pt-6">
                  <h3 className="mb-2">{pkg.name}</h3>
                  <p className="text-2xl font-semibold text-primary mb-2">{pkg.price}</p>
                  <p className="text-sm text-muted-foreground mb-6">{pkg.description}</p>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact">
                    <Button className="w-full" variant={pkg.popular ? 'default' : 'outline'}>
                      Get Started
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8">
            All packages include responsive design, basic SEO, and quality assurance testing
          </p>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Our Development Process</h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              A structured approach that ensures quality delivery
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { step: 1, title: 'Discovery', desc: 'Understand requirements and goals' },
              { step: 2, title: 'Planning', desc: 'Define scope, timeline, and milestones' },
              { step: 3, title: 'Design', desc: 'Create wireframes and visual designs' },
              { step: 4, title: 'Development', desc: 'Build and test your solution' },
              { step: 5, title: 'Launch', desc: 'Deploy and provide support' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary-foreground text-primary flex items-center justify-center mx-auto mb-4 font-semibold">
                  {item.step}
                </div>
                <h4 className="mb-2">{item.title}</h4>
                <p className="text-sm opacity-90">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">Ready to Start Your Project?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Get a free consultation and project estimate. Let's discuss how we can help you achieve your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg">
                Inquire Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button size="lg" variant="outline">
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}