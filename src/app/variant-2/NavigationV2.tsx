import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, ShoppingCart } from 'lucide-react';
import { Button } from '../components/Button';

export function NavigationV2() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Equipment', href: '#equipment' },
    { label: 'Technology', href: '#tech' },
    { label: 'Implantology', href: '#implants' },
    { label: 'Service', href: '#service' },
    { label: 'About', href: '#about' }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${scrolled
        ? 'py-3 bg-white/80 backdrop-blur-md shadow-lg border-b border-blue-100'
        : 'py-6 bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="group flex items-center gap-3">
              <div className="relative">
                <div className="absolute -inset-1 bg-blue-400 rounded-full blur opacity-0 group-hover:opacity-30 transition-opacity"></div>
                <img
                  src="https://elexadent.com/wp-content/uploads/denta-logo-1.png"
                  alt="Elexadent Logo"
                  className="h-10 lg:h-12 w-auto relative"
                  style={{ filter: scrolled ? 'none' : 'brightness(1.1)' }}
                />
              </div>
              <span className={`text-xl font-bold tracking-tight hidden lg:block ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}>
                Elexadent <span className="text-blue-500 underline decoration-blue-500/30">Equipping</span>
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-semibold tracking-wide transition-all hover:text-blue-500 relative group text-slate-700`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Interaction area */}
          <div className="hidden xl:flex items-center gap-6">
            <div className="flex flex-col items-end mr-2">
              <span className="text-[10px] uppercase tracking-widest text-blue-500 font-bold">Priority Support</span>
              <a href="tel:02030026651" className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors">
                0203 002 6651
              </a>
            </div>
            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 py-5 text-sm font-bold shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Get a Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="xl:hidden p-3 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`xl:hidden absolute top-full left-0 right-0 bg-white shadow-2xl transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-[90vh] opacity-100 py-8' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="px-8 space-y-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div className="flex items-center gap-4 text-slate-600">
              <Phone className="w-5 h-5 text-blue-500" />
              <span className="font-semibold text-slate-900">0203 002 6651</span>
            </div>
            <Button className="w-full bg-blue-600 text-white rounded-full py-4 text-lg font-bold">
              Get a Quote
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
