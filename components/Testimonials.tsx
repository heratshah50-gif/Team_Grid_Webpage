
import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "The real-time monitoring and predictive analytics have helped us improve our development velocity by 40%.",
    author: "Avnish Gevariya",
    role: "CMO, BrandGrid",
    avatar: "https://i.pravatar.cc/150?u=avnish",
    highlight: false
  },
  {
    quote: "This has transformed how we understand our team's productivity. The insights are incredibly accurate.",
    author: "Rupesh Sanghavi",
    role: "CEO, Boson tech",
    avatar: "https://i.pravatar.cc/150?u=rupesh",
    highlight: true
  },
  {
    quote: "Meaningful insights without being intrusive. My team actually appreciates the data.",
    author: "Mayank Rashiya",
    role: "CEO, Webapprise",
    avatar: "https://i.pravatar.cc/150?u=mayank",
    highlight: false
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 border border-teal-500/30 bg-teal-500/10 text-teal-400 text-[11px] font-extrabold rounded-full uppercase tracking-widest mb-6">
            Customer Success
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">Trusted by Leading Teams</h2>
          <p className="text-slate-400 text-lg">See what our customers say about TeamGrid</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          {testimonials.map((t, i) => (
            <div 
              key={i} 
              className={`relative p-10 rounded-[32px] transition-all duration-500 flex flex-col h-full ${
                t.highlight 
                  ? 'bg-teal-400 text-black scale-110 z-10 shadow-[0_20px_60px_rgba(45,212,191,0.3)]' 
                  : 'bg-slate-900/40 border border-slate-800 text-white'
              }`}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className={`w-4 h-4 fill-current ${t.highlight ? 'text-black' : 'text-yellow-500'}`} />
                ))}
              </div>
              
              <blockquote className={`text-xl font-bold leading-relaxed mb-10 flex-1 ${t.highlight ? 'text-black' : 'text-slate-200'}`}>
                "{t.quote}"
              </blockquote>

              <div className="flex items-center gap-4 pt-6 border-t border-current opacity-20">
                <img src={t.avatar} alt={t.author} className="w-10 h-10 rounded-full grayscale-[0.5]" />
                <div>
                  <div className="font-bold text-sm">{t.author}</div>
                  <div className={`text-xs ${t.highlight ? 'text-black/60' : 'text-slate-500'}`}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
