import React from 'react';
import { Card } from './Card';
import { Shield, Award, Headphones, Truck, Clock, ThumbsUp } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Premium Quality',
    description: 'All equipment is certified to the highest industry standards with comprehensive quality assurance.'
  },
  {
    icon: Award,
    title: '12-Month Warranty',
    description: 'Extended warranty coverage on all products with comprehensive protection and support.'
  },
  {
    icon: Headphones,
    title: 'Expert Support',
    description: '24/7 technical support from our team of certified dental equipment specialists.'
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Quick and reliable delivery across the UK with professional installation services.'
  },
  {
    icon: Clock,
    title: '15+ Years Experience',
    description: 'Over a decade of expertise in supplying premium dental equipment to practices nationwide.'
  },
  {
    icon: ThumbsUp,
    title: 'Competitive Pricing',
    description: 'Best value for money with flexible payment options and volume discounts available.'
  }
];

export function WhyElexadent() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <ThumbsUp className="w-4 h-4" />
            <span className="text-sm font-semibold tracking-wide uppercase" style={{ fontFamily: 'var(--font-label)' }}>
              Why Choose Us
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            Why Dental Practices Trust
            <span className="block" style={{ background: 'linear-gradient(135deg, #d4277f, #FC73C3)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Elexadent
            </span>
          </h2>
          <p className="text-xl text-neutral-medium max-w-3xl mx-auto" style={{ fontFamily: 'var(--font-body)' }}>
            We're more than just a supplier - we're your partner in providing exceptional dental care with cutting-edge equipment and unwavering support.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} hover className="group">
                <div className="flex flex-col items-start gap-4">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-xl font-semibold text-on-surface mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                      {feature.title}
                    </h3>
                    <p className="text-neutral-medium leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Stats Banner */}
        <div className="mt-20 rounded-2xl p-8 lg:p-12 text-white" style={{ background: 'linear-gradient(135deg, #d4277f 0%, #FC73C3 100%)', boxShadow: 'var(--shadow-lg)' }}>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="border-r border-white/20 last:border-0">
              <div className="text-4xl lg:text-5xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                500+
              </div>
              <div className="text-sm text-white/90 uppercase tracking-wide" style={{ fontFamily: 'var(--font-label)' }}>
                Practices Served
              </div>
            </div>
            <div className="border-r border-white/20 last:border-0">
              <div className="text-4xl lg:text-5xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                2,000+
              </div>
              <div className="text-sm text-white/90 uppercase tracking-wide" style={{ fontFamily: 'var(--font-label)' }}>
                Equipment Installed
              </div>
            </div>
            <div className="border-r border-white/20 last:border-0">
              <div className="text-4xl lg:text-5xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                98%
              </div>
              <div className="text-sm text-white/90 uppercase tracking-wide" style={{ fontFamily: 'var(--font-label)' }}>
                Customer Satisfaction
              </div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                24/7
              </div>
              <div className="text-sm text-white/90 uppercase tracking-wide" style={{ fontFamily: 'var(--font-label)' }}>
                Support Available
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}