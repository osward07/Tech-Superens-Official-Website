import { ContactForm } from '../components/ContactForm';
import { Card, CardContent } from '../components/ui/card';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export function Contact() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-6">Get in Touch</h1>
            <p className="text-lg text-muted-foreground">
              Tell us about your project — we'll respond within 24 hours with a free consultation 
              and project estimate.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div>
                <h2 className="mb-6">Contact Information</h2>
                <p className="text-muted-foreground mb-8">
                  We're here to help! Reach out through any of these channels.
                </p>
              </div>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Email</p>
                      <a 
                        href="mailto:hello@techsuperens.com" 
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        hello@techsuperens.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Phone</p>
                      <a 
                        href="tel:+639123456789" 
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        +63 912 345 6789
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Location</p>
                      <p className="text-sm text-muted-foreground">
                        Manila, Philippines
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Business Hours</p>
                      <p className="text-sm text-muted-foreground">
                        Monday - Friday<br />
                        9:00 AM - 6:00 PM (PHT)
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground">
                <CardContent className="pt-6">
                  <h3 className="mb-3">Quick Response Time</h3>
                  <p className="text-sm opacity-90">
                    We typically respond to all inquiries within 24 hours during business days.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="pt-6">
                  <h2 className="mb-6">Send Us a Message</h2>
                  <ContactForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                q: 'How long does a typical project take?',
                a: 'Project timelines vary based on complexity. A simple website takes 4-6 weeks, while complex web applications can take 8-16 weeks. We provide a detailed timeline during the planning phase.',
              },
              {
                q: 'Do you offer payment plans?',
                a: 'Yes! We offer flexible payment terms, typically split into milestone-based payments (e.g., 30% deposit, 30% midway, 40% on completion).',
              },
              {
                q: 'Will my website be mobile-friendly?',
                a: 'Absolutely! All our websites are built mobile-first and fully responsive, ensuring they look great on all devices.',
              },
              {
                q: 'Do you provide ongoing support after launch?',
                a: 'Yes, all projects include a support period (1-6 months depending on the package). We also offer ongoing maintenance plans.',
              },
              {
                q: 'Can you help with an existing website?',
                a: 'Yes! We can redesign, rebuild, or maintain your existing website. Contact us to discuss your needs.',
              },
            ].map((faq, i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <h4 className="mb-3">{faq.q}</h4>
                  <p className="text-sm text-muted-foreground">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
