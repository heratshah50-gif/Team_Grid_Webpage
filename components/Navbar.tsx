
import React from 'react';

const Navbar: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 96; // navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 red-grid-bg h-24 flex items-center border-t-4 border-blue-500 shadow-2xl">
      <div className="max-w-[1600px] mx-auto w-full px-8 md:px-12 flex justify-between items-center">
        
        {/* Logo Section */}
        <div 
          className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-10 h-10 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Central colorful star pattern from TeamGrid logo image */}
              <g transform="translate(50, 50)">
                <path d="M-5 -35 L5 -35 L8 -15 L-8 -15 Z" fill="#4ade80" transform="rotate(0)" />
                <path d="M-5 -35 L5 -35 L8 -15 L-8 -15 Z" fill="#f97316" transform="rotate(45)" />
                <path d="M-5 -35 L5 -35 L8 -15 L-8 -15 Z" fill="#3b82f6" transform="rotate(90)" />
                <path d="M-5 -35 L5 -35 L8 -15 L-8 -15 Z" fill="#8b5cf6" transform="rotate(135)" />
                <path d="M-5 -35 L5 -35 L8 -15 L-8 -15 Z" fill="#ef4444" transform="rotate(180)" />
                <path d="M-5 -35 L5 -35 L8 -15 L-8 -15 Z" fill="#14b8a6" transform="rotate(225)" />
                <path d="M-5 -35 L5 -35 L8 -15 L-8 -15 Z" fill="#facc15" transform="rotate(270)" />
                <path d="M-5 -35 L5 -35 L8 -15 L-8 -15 Z" fill="#ec4899" transform="rotate(315)" />
                
                {/* Accent dots at tips as seen in some versions of the logo */}
                <circle cx="0" cy="-38" r="3" fill="#4ade80" />
                <circle cx="27" cy="-27" r="3" fill="#f97316" />
                <circle cx="38" cy="0" r="3" fill="#3b82f6" />
                <circle cx="27" cy="27" r="3" fill="#8b5cf6" />
                <circle cx="0" cy="38" r="3" fill="#ef4444" />
                <circle cx="-27" cy="27" r="3" fill="#14b8a6" />
                <circle cx="-38" cy="0" r="3" fill="#facc15" />
                <circle cx="-27" cy="-27" r="3" fill="#ec4899" />
              </g>
            </svg>
          </div>
          <span className="text-3xl font-bold text-white tracking-tight -ml-1">TeamGrid</span>
        </div>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center space-x-12">
          {[
            { label: 'Features', id: 'features' },
            { label: 'Pricing', id: 'pricing' },
            { label: 'Solutions', id: 'solutions' },
            { label: 'How It Works', id: 'how-it-works' },
            { label: 'FAQ', id: 'faq' }
          ].map((item) => (
            <button 
              key={item.label} 
              onClick={() => scrollToSection(item.id)}
              className="text-base font-medium text-slate-300 hover:text-white transition-colors tracking-wide"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-10">
          <button className="hidden sm:block text-base font-semibold text-slate-300 hover:text-white transition-colors">
            Sign In
          </button>
          <button 
            onClick={() => scrollToSection('features')}
            className="text-base font-semibold text-teal-400 hover:text-teal-300 transition-colors"
          >
            Demo
          </button>
          <button 
            onClick={() => scrollToSection('pricing')}
            className="teal-grid-button px-8 py-4 rounded-2xl text-black font-extrabold text-base transition-all hover:scale-105 hover:brightness-110 active:scale-95 shadow-inner"
          >
            Free 30-Day Trial
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
