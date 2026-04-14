import React from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { ArrowRight, Calendar, Clock, Tag } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const blogPosts = [
  {
    id: 1,
    title: 'The Future of Digital Dentistry: 2026 Trends',
    excerpt: 'Explore the latest innovations transforming modern dental practices with cutting-edge digital technology and AI-powered diagnostics.',
    image: 'https://images.unsplash.com/photo-1562330743-860aa0be572f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjB0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMG5ld3N8ZW58MXx8fHwxNzc2MTkwODIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Technology',
    date: 'April 10, 2026',
    readTime: '5 min read',
    featured: true
  },
  {
    id: 2,
    title: 'Essential Equipment Maintenance Tips for Dental Practices',
    excerpt: 'Learn best practices for maintaining your dental equipment to ensure longevity, optimal performance, and patient safety.',
    image: 'https://images.unsplash.com/photo-1734518352247-706431856d33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjBlcXVpcG1lbnQlMjBtYWludGVuYW5jZSUyMGd1aWRlfGVufDF8fHx8MTc3NjE5MDgyNHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Maintenance',
    date: 'April 8, 2026',
    readTime: '7 min read',
    featured: false
  },
  {
    id: 3,
    title: 'Maximizing ROI: Smart Investment in Dental Equipment',
    excerpt: 'Strategic guidance on selecting the right equipment for your practice to maximize return on investment and patient satisfaction.',
    image: 'https://images.unsplash.com/photo-1681939282781-341ac4f61996?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjBwcmFjdGljZSUyMG1hbmFnZW1lbnQlMjB0aXBzfGVufDF8fHx8MTc3NjE5MDgyNHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Business',
    date: 'April 5, 2026',
    readTime: '6 min read',
    featured: false
  }
];

export function Blog() {
  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <section className="py-20 lg:py-32 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Tag className="w-4 h-4" />
            <span className="text-sm font-semibold tracking-wide uppercase" style={{ fontFamily: 'var(--font-label)' }}>
              Latest Insights
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            Stay Updated With Industry News
          </h2>
          <p className="text-xl text-neutral-medium max-w-3xl mx-auto" style={{ fontFamily: 'var(--font-body)' }}>
            Expert insights, product updates, and industry trends to help you stay ahead in dental practice management.
          </p>
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <Card hover className="mb-12 overflow-hidden p-0 group cursor-pointer">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Image */}
              <div className="relative aspect-[16/10] lg:aspect-auto overflow-hidden">
                <ImageWithFallback
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-6 left-6 text-white px-4 py-2 rounded-full text-sm font-semibold" style={{ background: '#0369A9' }}>
                  Featured Article
                </div>
              </div>

              {/* Content */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4 text-sm">
                  <span className="inline-flex items-center gap-1 text-primary font-semibold uppercase tracking-wide" style={{ fontFamily: 'var(--font-label)' }}>
                    <Tag className="w-4 h-4" />
                    {featuredPost.category}
                  </span>
                  <span className="flex items-center gap-1 text-neutral-medium">
                    <Calendar className="w-4 h-4" />
                    {featuredPost.date}
                  </span>
                  <span className="flex items-center gap-1 text-neutral-medium">
                    <Clock className="w-4 h-4" />
                    {featuredPost.readTime}
                  </span>
                </div>

                <h3 className="text-3xl lg:text-4xl mb-4 group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-display)' }}>
                  {featuredPost.title}
                </h3>

                <p className="text-lg text-neutral-medium mb-6 leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                  {featuredPost.excerpt}
                </p>

                <Button variant="tertiary" className="group/btn self-start">
                  Read Full Article
                  <ArrowRight className="w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Regular Posts Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {regularPosts.map((post) => (
            <Card key={post.id} hover className="group cursor-pointer overflow-hidden p-0">
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <ImageWithFallback
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3 text-sm">
                  <span className="inline-flex items-center gap-1 text-primary font-semibold uppercase tracking-wide" style={{ fontFamily: 'var(--font-label)' }}>
                    <Tag className="w-3 h-3" />
                    {post.category}
                  </span>
                  <span className="text-neutral-light">•</span>
                  <span className="text-neutral-medium">{post.date}</span>
                </div>

                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-display)' }}>
                  {post.title}
                </h3>

                <p className="text-neutral-medium mb-4 line-clamp-2" style={{ fontFamily: 'var(--font-body)' }}>
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-1 text-sm text-neutral-medium">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </div>
                  <button className="text-sm font-medium text-primary hover:underline">
                    Read More →
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="primary" size="lg" className="group">
            View All Articles
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}