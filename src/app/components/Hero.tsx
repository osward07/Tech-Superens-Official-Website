import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 to-secondary/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full">
              <span className="text-sm">🚀 Your Digital Partner in the Philippines</span>
            </div>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl">
              Digital Solutions That Grow Your Business
            </h1>
            <p className="text-lg text-muted-foreground">
              We build fast, mobile-first websites and web apps — clean code, clear results. 
              From startups to established businesses, we turn your vision into reality.
            </p>
            
            {/* Benefits List */}
            <ul className="space-y-3">
              {['Fast & responsive design', 'Mobile-first approach', 'SEO optimized', 'Measurable results'].map((benefit) => (
                <li key={benefit} className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/contact">
                <Button size="lg" className="group">
                  Inquire Now
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button size="lg" variant="outline">
                  View Our Work
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NjExMTExNzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Web Development Coding"
                className="w-full h-auto"
              />
            </div>
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-xl border border-border">
              <p className="text-3xl font-semibold text-primary">50+</p>
              <p className="text-sm text-muted-foreground">Projects Completed</p>
            </div>
            <div className="absolute -top-6 -right-6 bg-white p-6 rounded-lg shadow-xl border border-border">
              <p className="text-3xl font-semibold text-primary">35+</p>
              <p className="text-sm text-muted-foreground">Happy Clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}