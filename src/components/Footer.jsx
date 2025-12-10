import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold mb-2">U.P.A.S.M. Udagama</h3>
            <p className="text-gray-400">Software Engineer & Full-Stack Developer</p>
          </div>
          
          <button
            onClick={scrollToTop}
            className="p-3 bg-primary rounded-full hover:bg-secondary transition-colors duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-6 h-6" />
          </button>
        </div>
        
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              © {new Date().getFullYear()} All rights reserved.
            </p>
            
            <div className="flex items-center space-x-2">
              <span className="text-gray-400">Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span className="text-gray-400">using React & Tailwind CSS</span>
            </div>
          </div>
          
          <div className="mt-6 text-center text-gray-500 text-sm">
            <p>
              "The only way to do great work is to love what you do." - Steve Jobs
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;