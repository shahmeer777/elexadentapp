import React, { useState } from 'react';
import { Card } from './Card';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const testimonials = [
  {
    id: 1,
    name: 'Dr. Sarah Mitchell',
    role: 'Principal Dentist',
    practice: 'Smile Care London',
    image: 'https://images.unsplash.com/photo-1729162128021-f37dca3ff30d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGRlbnRpc3QlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzYxOTA2Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    text: 'Elexadent has transformed our practice with their premium equipment. The dental chairs are exceptional - ergonomic, reliable, and our patients love them. The after-sales support is outstanding.',
    verified: true
  },
  {
    id: 2,
    name: 'Dr. James Patterson',
    role: 'Implant Specialist',
    practice: 'Advanced Dental Solutions',
    image: 'https://images.unsplash.com/photo-1650803075918-efbee311735d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXRpc2ZpZWQlMjBwYXRpZW50JTIwZGVudGFsJTIwY2FyZXxlbnwxfHx8fDE3NzYxOTA2Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    text: 'The implant systems from Elexadent are world-class. Superior quality, excellent osseointegration rates, and competitive pricing. I\'ve been using them for 3 years and couldn\'t be happier.',
    verified: true
  },
  {
    id: 3,
    name: 'Dr. Emily Chen',
    role: 'Practice Owner',
    practice: 'City Centre Dental',
    image: 'https://images.unsplash.com/photo-1729162128021-f37dca3ff30d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGRlbnRpc3QlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzYxOTA2Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    text: 'From our initial consultation to installation and beyond, Elexadent has been professional, responsive, and helpful. Their X-ray systems have improved our diagnostic capabilities significantly.',
    verified: true
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-20 lg:py-32 text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #d4277f 0%, #FC73C3 60%, #fd9fd5 100%)' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-semibold tracking-wide uppercase" style={{ fontFamily: 'var(--font-label)' }}>
              Client Testimonials
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            Trusted by Leading Practices
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto" style={{ fontFamily: 'var(--font-body)' }}>
            Don't just take our word for it - hear from dental professionals who've transformed their practices with our equipment.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-surface-container-lowest/95 backdrop-blur-md">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              {/* Client Image */}
              <div className="flex flex-col items-center text-center md:text-left">
                <div className="relative mb-4">
                  <div className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-primary/20">
                    <ImageWithFallback
                      src={currentTestimonial.image}
                      alt={currentTestimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {currentTestimonial.verified && (
                    <div className="absolute bottom-0 right-0 w-10 h-10 bg-success rounded-full flex items-center justify-center ring-4 ring-surface-container-lowest">
                      <svg className="w-5 h-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-on-surface mb-1" style={{ fontFamily: 'var(--font-display)' }}>
                    {currentTestimonial.name}
                  </h4>
                  <p className="text-sm text-neutral-medium mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                    {currentTestimonial.role}
                  </p>
                  <p className="text-xs font-semibold" style={{ fontFamily: 'var(--font-label)', color: '#fbbf24' }}>
                    {currentTestimonial.practice}
                  </p>
                </div>
              </div>

              {/* Testimonial Content */}
              <div className="md:col-span-2">
                <Quote className="w-12 h-12 mb-4" style={{ color: 'rgba(255,255,255,0.25)' }} />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-warning fill-current" />
                  ))}
                </div>

                <blockquote className="text-lg text-on-surface leading-relaxed mb-6" style={{ fontFamily: 'var(--font-body)' }}>
                  "{currentTestimonial.text}"
                </blockquote>

                {currentTestimonial.verified && (
                  <div className="inline-flex items-center gap-2 bg-white/20 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Verified Owner
                  </div>
                )}
              </div>
            </div>
          </Card>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full flex items-center justify-center transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex 
                      ? 'w-8 bg-white' 
                      : 'w-2 bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full flex items-center justify-center transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
          {[
            { value: '500+', label: 'Happy Clients' },
            { value: '4.9/5', label: 'Average Rating' },
            { value: '98%', label: 'Satisfaction Rate' },
            { value: '15+', label: 'Years Experience' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                {stat.value}
              </div>
              <div className="text-sm text-white/80" style={{ fontFamily: 'var(--font-label)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}