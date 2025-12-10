import React, { useState } from 'react';
import { Menu, X, User, Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Training', href: '#training' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="section-container py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <User className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold text-gray-900">Sawachana</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-gray-600 hover:text-primary font-medium transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-gray-600 hover:text-primary font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex space-x-4 pt-4">
                <a href="mailto:sawachanamandakith@gmail.com" className="p-2 hover:bg-gray-100 rounded">
                  <Mail className="w-5 h-5" />
                </a>
                <a href="tel:+94768555717" className="p-2 hover:bg-gray-100 rounded">
                  <Phone className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com/in/sawachana-mudagama-54b2b7234" target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-gray-100 rounded">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="https://github.com/Sawachanamandakith" target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-gray-100 rounded">
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;