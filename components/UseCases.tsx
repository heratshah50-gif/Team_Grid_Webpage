
import React from 'react';
import { Rocket, TrendingUp, Code2, Settings } from 'lucide-react';

const useCases = [
  {
    title: 'For Founders',
    description: 'Get a pulse on operations without micromanaging.',
    icon: <Rocket className="w-6 h-6 text-black" />,
    iconBg: 'bg-[#00d9c0]',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'For CEOs',
    description: 'Data-driven decisions for resource allocation.',
    icon: <TrendingUp className="w-6 h-6 text-white" />,
    iconBg: 'bg-[#7c72af]',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'For CTOs',
    description: 'Identify technical blockers and optimize flow.',
    icon: <Code2 className="w-6 h-6 text-white" />,
    iconBg: 'bg-[#3b82f6]',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'For Operations',
    description: 'Eliminate waste and optimize workflows.',
    icon: <Settings className="w-6 h-6 text-white" />,
    iconBg: 'bg-[#f97316]',
    // High-quality team meeting photo matching the visual intent
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800',
  }
];

const UseCases: React.FC = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block px-5 py-2 bg-[#f0fdfa] text-[#14b8a6] text-[11px] font-black rounded-full uppercase tracking-[0.15em] border border-[#ccfbf1] mb-8">
            Use Cases
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-black tracking-tight leading-tight">
            Built for Every Leader Who Needs Clarity
          </h2>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((useCase, index) => (
            <div 
              key={index} 
              className="relative h-[540px] rounded-[48px] overflow-hidden group cursor-pointer shadow-xl transition-all duration-500 hover:-translate-y-2"
            >
              {/* Card Background Image */}
              <img 
                src={useCase.image} 
                alt={useCase.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  // Fallback for image loading issues
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=800';
                }}
              />
              
              {/* Strong Bottom-heavy Gradient for Text Legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent"></div>

              {/* Card Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-10 flex flex-col items-start z-10">
                {/* Icon Box */}
                <div className={`${useCase.iconBg} w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-xl`}>
                  {useCase.icon}
                </div>
                
                {/* Title and Description */}
                <h4 className="text-[28px] font-black text-white mb-3 tracking-tight">
                  {useCase.title}
                </h4>
                <p className="text-[16px] text-slate-300 leading-relaxed font-medium">
                  {useCase.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
