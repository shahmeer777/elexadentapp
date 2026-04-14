import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export function Footer() {
  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Products', href: '#products' },
    { label: 'Events', href: '#events' },
    { label: 'About Us', href: '#about' },
    { label: 'Contact', href: '#contact' }
  ];

  const productCategories = [
    'Dental Chairs',
    'Dental Implants',
    'X-Ray Machines',
    'Spare Parts',
    'Accessories',
    'Complete Solutions'
  ];

  const resources = [
    'Product Catalog',
    'Installation Guide',
    'Warranty Information',
    'FAQs',
    'Blog',
    'Support Center'
  ];

  return (
    <footer style={{ background: '#0369A9' }} className="text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <img 
                src="https://elexadent.com/wp-content/uploads/denta-logo-1.png" 
                alt="Elexadent Logo" 
                className="h-14 w-auto"
              />
            </div>

            <p className="text-white/70 mb-6 leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
              Your trusted partner in premium dental equipment. Serving practices across the UK for over 15 years.
            </p>

            <div className="flex gap-3">
              {[
                { icon: Facebook, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Instagram, href: '#' }
              ].map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
                    style={{ background: 'rgba(255,255,255,0.1)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = '#FC73C3')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white" style={{ fontFamily: 'var(--font-display)' }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/70 transition-colors hover:text-primary"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white" style={{ fontFamily: 'var(--font-display)' }}>
              Products
            </h4>
            <ul className="space-y-3">
              {productCategories.map((category) => (
                <li key={category}>
                  <a
                    href="#products"
                    className="text-white/70 transition-colors hover:text-primary"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white" style={{ fontFamily: 'var(--font-display)' }}>
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: '#FC73C3' }} />
                <div>
                  <div className="text-xs text-white/50 uppercase tracking-wide mb-1" style={{ fontFamily: 'var(--font-label)' }}>
                    Phone
                  </div>
                  <a href="tel:02030026651" className="text-white/80 hover:text-primary transition-colors">
                    02030026651
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: '#FC73C3' }} />
                <div>
                  <div className="text-xs text-white/50 uppercase tracking-wide mb-1" style={{ fontFamily: 'var(--font-label)' }}>
                    Email
                  </div>
                  <a href="mailto:info@elexadent.com" className="text-white/80 hover:text-primary transition-colors">
                    info@elexadent.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: '#FC73C3' }} />
                <div>
                  <div className="text-xs text-white/50 uppercase tracking-wide mb-1" style={{ fontFamily: 'var(--font-label)' }}>
                    Address
                  </div>
                  <p className="text-white/80">
                    London, United Kingdom
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: '1px solid rgba(252,115,195,0.15)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/50" style={{ fontFamily: 'var(--font-body)' }}>
              © 2026 Elexadent. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-white/50 hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/50 hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-white/50 hover:text-primary transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}