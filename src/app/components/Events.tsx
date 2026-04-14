import React, { useState } from 'react';
import { Card } from './Card';
import { Calendar, MapPin, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const events = [
  {
    id: 1,
    title: 'International Dental Equipment Expo 2026',
    date: 'May 15-17, 2026',
    location: 'ExCeL London, UK',
    attendees: '5,000+ Expected',
    image: 'https://images.unsplash.com/photo-1508997449629-303059a039c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjBjb25mZXJlbmNlJTIwaGVhbHRoY2FyZSUyMGV2ZW50fGVufDF8fHx8MTc3NjE5MDYzOHww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Join us at the UK\'s premier dental equipment exhibition featuring the latest innovations.',
    featured: true
  },
  {
    id: 2,
    title: 'Advanced Implantology Workshop',
    date: 'June 8, 2026',
    location: 'Elexadent Training Center',
    attendees: '50 Seats Available',
    image: 'https://images.unsplash.com/photo-1762625570087-6d98fca29531?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjBjbGluaWMlMjBtb2Rlcm4lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzYwNzU3ODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Hands-on training with leading implantologists using our latest systems.',
    featured: false
  },
  {
    id: 3,
    title: 'Digital Dentistry Symposium',
    date: 'July 22, 2026',
    location: 'Manchester Conference Centre',
    attendees: '300+ Registered',
    image: 'https://images.unsplash.com/photo-1643660527098-559f89e45a92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkZW50YWwlMjBjaGFpciUyMG1lZGljYWwlMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzc2MTkwNjM1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Explore the future of digital workflows in modern dental practices.',
    featured: false
  }
];

export function Events() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % events.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + events.length) % events.length);
  };

  return (
    <section id="events" className="py-20 lg:py-32 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-semibold tracking-wide uppercase" style={{ fontFamily: 'var(--font-label)' }}>
              Upcoming Events
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            Connect & Learn With Us
          </h2>
          <p className="text-xl text-neutral-medium max-w-3xl mx-auto" style={{ fontFamily: 'var(--font-body)' }}>
            Join our educational events, workshops, and exhibitions to stay at the forefront of dental technology.
          </p>
        </div>

        {/* Events Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {events.map((event) => (
                <div key={event.id} className="w-full flex-shrink-0 px-2">
                  <Card className="overflow-hidden p-0">
                    <div className="grid md:grid-cols-2 gap-0">
                      {/* Image */}
                      <div className="relative aspect-[4/3] md:aspect-auto">
                        <ImageWithFallback
                          src={event.image}
                          alt={event.title}
                          className="w-full h-full object-cover"
                        />
                        {event.featured && (
                          <div className="absolute top-6 left-6 px-4 py-2 rounded-full text-sm font-semibold text-secondary" style={{ background: '#fbbf24' }}>
                            ⭐ Featured Event
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-8 lg:p-12 flex flex-col justify-center">
                        <div className="space-y-6">
                          <div>
                            <h3 className="text-2xl lg:text-3xl mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                              {event.title}
                            </h3>
                            <p className="text-neutral-medium" style={{ fontFamily: 'var(--font-body)' }}>
                              {event.description}
                            </p>
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-center gap-3 text-on-surface">
                              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                <Calendar className="w-5 h-5 text-primary" />
                              </div>
                              <div>
                                <div className="text-xs text-neutral-medium uppercase tracking-wide" style={{ fontFamily: 'var(--font-label)' }}>
                                  Date
                                </div>
                                <div className="font-semibold">{event.date}</div>
                              </div>
                            </div>

                            <div className="flex items-center gap-3 text-on-surface">
                              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                <MapPin className="w-5 h-5 text-primary" />
                              </div>
                              <div>
                                <div className="text-xs text-neutral-medium uppercase tracking-wide" style={{ fontFamily: 'var(--font-label)' }}>
                                  Location
                                </div>
                                <div className="font-semibold">{event.location}</div>
                              </div>
                            </div>

                            <div className="flex items-center gap-3 text-on-surface">
                              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                <Users className="w-5 h-5 text-primary" />
                              </div>
                              <div>
                                <div className="text-xs text-neutral-medium uppercase tracking-wide" style={{ fontFamily: 'var(--font-label)' }}>
                                  Attendees
                                </div>
                                <div className="font-semibold">{event.attendees}</div>
                              </div>
                            </div>
                          </div>

                          <div className="pt-4">
                            <button className="text-white px-8 py-3 rounded-[0.75rem] font-medium hover:shadow-lg hover:scale-[1.02] transition-all" style={{ background: 'linear-gradient(135deg, #d4277f, #FC73C3)' }}>
                              Register Now
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-surface-container-lowest rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all"
            style={{ boxShadow: 'var(--shadow-md)' }}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-surface-container-lowest rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all"
            style={{ boxShadow: 'var(--shadow-md)' }}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {events.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex 
                    ? 'w-8 bg-primary' 
                    : 'w-2 bg-neutral-light/30 hover:bg-neutral-light/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}