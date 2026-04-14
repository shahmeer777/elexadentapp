import React from 'react';
import { Button } from './Button';
import { Phone, Mail, MessageSquare, Calendar } from 'lucide-react';

export function ContactCTA() {
  return (
    <section className="py-20 lg:py-32 bg-surface-container-lowest relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-container rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
              <MessageSquare className="w-4 h-4" />
              <span className="text-sm font-semibold tracking-wide uppercase" style={{ fontFamily: 'var(--font-label)' }}>
                Get In Touch
              </span>
            </div>

            <h2 className="text-4xl lg:text-5xl mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              Ready to Upgrade Your
              <span className="block" style={{ background: 'linear-gradient(135deg, #d4277f, #FC73C3)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Dental Practice?
              </span>
            </h2>

            <p className="text-xl text-neutral-medium mb-8 leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
              Our team of dental equipment specialists is ready to help you find the perfect solutions for your practice. Get a personalized quote or schedule a consultation today.
            </p>

            {/* Contact Methods */}
            <div className="space-y-4 mb-8">
              <a href="tel:02030026651" className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <Phone className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <div>
                  <div className="text-xs text-neutral-medium uppercase tracking-wide" style={{ fontFamily: 'var(--font-label)' }}>
                    Call Us
                  </div>
                  <div className="text-lg font-semibold text-on-surface">02030026651</div>
                </div>
              </a>

              <a href="mailto:info@elexadent.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <Mail className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <div>
                  <div className="text-xs text-neutral-medium uppercase tracking-wide" style={{ fontFamily: 'var(--font-label)' }}>
                    Email Us
                  </div>
                  <div className="text-lg font-semibold text-on-surface">info@elexadent.com</div>
                </div>
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg" className="group">
                Request a Quote
                <Phone className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="group">
                Book Appointment
                <Calendar className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-surface rounded-2xl p-8 lg:p-10" style={{ boxShadow: 'var(--shadow-lg)' }}>
            <h3 className="text-2xl font-semibold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              Quick Quote Request
            </h3>

            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-on-surface mb-2" style={{ fontFamily: 'var(--font-label)' }}>
                    First Name *
                  </label>
                  <input
                    type="text"
                    placeholder="John"
                    className="w-full px-4 py-3 bg-surface-container-lowest border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface mb-2" style={{ fontFamily: 'var(--font-label)' }}>
                    Last Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Smith"
                    className="w-full px-4 py-3 bg-surface-container-lowest border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface mb-2" style={{ fontFamily: 'var(--font-label)' }}>
                  Practice Name *
                </label>
                <input
                  type="text"
                  placeholder="Your Dental Practice"
                  className="w-full px-4 py-3 bg-surface-container-lowest border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-on-surface mb-2" style={{ fontFamily: 'var(--font-label)' }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 bg-surface-container-lowest border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-surface mb-2" style={{ fontFamily: 'var(--font-label)' }}>
                    Phone *
                  </label>
                  <input
                    type="tel"
                    placeholder="020 1234 5678"
                    className="w-full px-4 py-3 bg-surface-container-lowest border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface mb-2" style={{ fontFamily: 'var(--font-label)' }}>
                  Product Interest
                </label>
                <select className="w-full px-4 py-3 bg-surface-container-lowest border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all">
                  <option>Dental Chairs</option>
                  <option>Dental Implants</option>
                  <option>X-Ray Machines</option>
                  <option>Spare Parts</option>
                  <option>Complete Practice Setup</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface mb-2" style={{ fontFamily: 'var(--font-label)' }}>
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your requirements..."
                  className="w-full px-4 py-3 bg-surface-container-lowest border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                ></textarea>
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full">
                Submit Quote Request
              </Button>

              <p className="text-xs text-neutral-medium text-center">
                By submitting this form, you agree to our Privacy Policy and Terms of Service.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}