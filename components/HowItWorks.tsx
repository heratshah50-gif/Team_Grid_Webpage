
import React from 'react';
import { Download, PieChart, MessageSquare } from 'lucide-react';

const steps = [
  {
    title: 'Quick Install',
    description: 'Lightweight desktop agent installs in seconds. Works quietly in the background—your team won\'t notice any performance impact.',
    icon: <Download className="w-10 h-10 text-teal-400" />
  },
  {
    title: 'Auto Analysis',
    description: 'TeamGrid automatically captures work patterns, categorizes activities, and builds a picture of how your team operates—no manual input needed.',
    icon: <PieChart className="w-10 h-10 text-teal-400" />
  },
  {
    title: 'Ask & Act',
    description: 'Start asking questions immediately. Get answers that help you make better decisions, support your team, and drive real improvements.',
    icon: <MessageSquare className="w-10 h-10 text-teal-400" />
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-1 border border-teal-500/30 bg-teal-500/10 text-teal-400 text-[11px] font-extrabold rounded-full uppercase tracking-widest mb-6">
            How It Works
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">From Setup to Insights in Minutes</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            No complex implementation. No IT department required. <br />
            Get started in under 5 minutes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, i) => (
            <div key={i} className="p-10 rounded-[32px] border border-slate-800 bg-slate-900/40 flex flex-col items-center text-center group hover:border-teal-500/50 transition-colors">
              <div className="w-20 h-20 rounded-[24px] bg-slate-800 flex items-center justify-center mb-8 group-hover:bg-slate-700 transition-colors">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <button className="bg-teal-400 text-black px-10 py-4 rounded-2xl font-black text-lg hover:bg-teal-300 transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(45,212,191,0.3)]">
            Get Started Free
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
