import { Link } from 'react-router-dom';
import { Code2, Facebook, Linkedin, Github, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Code2 className="h-8 w-8" />
              <span className="font-semibold">Tech Superens</span>
            </div>
            <p className="text-sm opacity-90">
              Digital solutions that grow your business. We build fast, mobile-first websites and web apps.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-75 transition-opacity"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-75 transition-opacity"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-75 transition-opacity"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:opacity-75 transition-opacity">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:opacity-75 transition-opacity">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:opacity-75 transition-opacity">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:opacity-75 transition-opacity">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:opacity-75 transition-opacity">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/services" className="hover:opacity-75 transition-opacity">
                  Web Development
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:opacity-75 transition-opacity">
                  E-Commerce
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:opacity-75 transition-opacity">
                  Website Design
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:opacity-75 transition-opacity">
                  CMS Integration
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:opacity-75 transition-opacity">
                  Maintenance
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <a href="mailto:hello@techsuperens.com" className="hover:opacity-75 transition-opacity">
                  hello@techsuperens.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <a href="tel:+639123456789" className="hover:opacity-75 transition-opacity">
                  +63 912 345 6789
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>Manila, Philippines</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-75">
          <p>&copy; {currentYear} Tech Superens. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:opacity-75 transition-opacity">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:opacity-75 transition-opacity">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
