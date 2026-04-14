import React from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { ArrowRight, Package } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const products = [
  {
    id: 1,
    title: 'Dental Chairs',
    description: 'State-of-the-art ergonomic dental chairs designed for patient comfort and practitioner efficiency.',
    image: 'https://images.unsplash.com/photo-1643660527098-559f89e45a92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkZW50YWwlMjBjaGFpciUyMG1lZGljYWwlMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzc2MTkwNjM1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    itemCount: '120+ Models',
    badge: 'Bestseller',
    badgeColor: 'green'
  },
  {
    id: 2,
    title: 'Dental Implants',
    description: 'Premium quality implant systems with superior osseointegration and long-term stability.',
    image: 'https://images.unsplash.com/photo-1771442873035-474765b40ac6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjBpbXBsYW50JTIwc3VyZ2VyeSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzYxOTA2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    itemCount: '50+ Types',
    badge: 'New Arrival',
    badgeColor: 'yellow'
  },
  {
    id: 3,
    title: 'X-Ray Machines',
    description: 'Advanced digital radiography systems for precise diagnostics with minimal radiation exposure.',
    image: 'https://images.unsplash.com/photo-1755526739866-c73f65b82f8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjB4cmF5JTIwbWFjaGluZSUyMHJhZGlvbG9neXxlbnwxfHx8fDE3NzYxOTA2Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    itemCount: '30+ Systems',
    badge: null,
    badgeColor: null
  },
  {
    id: 4,
    title: 'Spare Parts',
    description: 'Comprehensive inventory of genuine replacement parts for all major dental equipment brands.',
    image: 'https://images.unsplash.com/photo-1643216503902-56f8abbd9c01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjBlcXVpcG1lbnQlMjBzcGFyZSUyMHBhcnRzJTIwdG9vbHN8ZW58MXx8fHwxNzc2MTkwNjM3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    itemCount: '300+ Parts',
    badge: 'Special Offer',
    badgeColor: 'green'
  }
];

const badgeStyles: Record<string, string> = {
  green: 'bg-success text-white',
  yellow: 'bg-warning text-white',
  pink: 'bg-primary text-white'
};

export function Products() {
  return (
    <section id="products" className="py-20 lg:py-32 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Package className="w-4 h-4" />
            <span className="text-sm font-semibold tracking-wide uppercase" style={{ fontFamily: 'var(--font-label)' }}>
              Our Products
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            Comprehensive Equipment Solutions
          </h2>
          <p className="text-xl text-neutral-medium max-w-3xl mx-auto" style={{ fontFamily: 'var(--font-body)' }}>
            Discover our extensive range of premium dental equipment, carefully selected to meet the highest standards of quality and performance.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Card key={product.id} hover className="group cursor-pointer overflow-hidden p-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-[1rem]">
                <ImageWithFallback
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.badge && (
                  <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${badgeStyles[product.badgeColor!]}`}>
                    {product.badge}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold text-on-surface" style={{ fontFamily: 'var(--font-display)' }}>
                    {product.title}
                  </h3>
                  <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
                
                <p className="text-neutral-medium text-sm mb-4 line-clamp-2" style={{ fontFamily: 'var(--font-body)' }}>
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wide" style={{ fontFamily: 'var(--font-label)' }}>
                    {product.itemCount}
                  </span>
                  <button className="text-sm font-medium text-primary hover:underline">
                    View All →
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="primary" size="lg" className="group">
            View Complete Catalog
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}