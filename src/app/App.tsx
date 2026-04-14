import React from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Products } from './components/Products';
import { Events } from './components/Events';
import { Testimonials } from './components/Testimonials';
import { WhyElexadent } from './components/WhyElexadent';
import { Blog } from './components/Blog';
import { ContactCTA } from './components/ContactCTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <Products />
        <WhyElexadent />
        <Events />
        <Testimonials />
        <Blog />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
