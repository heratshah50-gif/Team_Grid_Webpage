
import React from 'react';
import { X, Check, Puzzle, Lightbulb, Sparkles } from 'lucide-react';

const ProblemSolution: React.FC = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 bg-teal-50 text-teal-400 text-[11px] font-extrabold rounded-full uppercase tracking-widest border border-teal-100/50 mb-8">
            The Problem
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight max-w-4xl mx-auto">
            Traditional Monitoring Breeds Distrust <br />
            You Need Operational Intelligence
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Card: The Problem */}
          <div className="bg-[#fff7f8] rounded-[40px] p-10 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-[#ffe4e6] rounded-2xl flex items-center justify-center mb-8">
              <Puzzle className="w-8 h-8 text-[#f43f5e]" fill="currentColor" fillOpacity="0.2" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">The Problem</h3>
            <p className="text-sm text-slate-600 mb-8 leading-relaxed">
              Traditional tools track screenshots and mouse clicks
            </p>
            <ul className="space-y-4 w-full">
              {[
                "Screenshot surveillance",
                "Mouse/keyboard tracking",
                "GPS location monitoring",
                "Creates trust issues"
              ].map((item, i) => (
                <li key={i} className="flex items-center justify-center gap-2 text-sm font-medium text-slate-700">
                  <X className="w-3.5 h-3.5 text-[#f43f5e]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Card: The Impact */}
          <div className="bg-[#fff9f4] rounded-[40px] p-10 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-[#ffedd5] rounded-2xl flex items-center justify-center mb-8">
              <Lightbulb className="w-8 h-8 text-[#f97316]" fill="currentColor" fillOpacity="0.2" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">The Impact</h3>
            <p className="text-sm text-slate-600 mb-8 leading-relaxed">
              Drowning in dashboards but still don't know:
            </p>
            <ul className="space-y-4 w-full">
              {[
                "Who's blocked vs. just busy?",
                "Where manual work wastes time?",
                "Which systems cause delays?",
                "What to fix first?"
              ].map((item, i) => (
                <li key={i} className="flex items-center justify-center gap-2 text-sm font-medium text-slate-700">
                  <X className="w-3.5 h-3.5 text-[#f43f5e]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Card: The Solution */}
          <div className="bg-[#eefcf9] rounded-[40px] p-10 flex flex-col items-center text-center shadow-sm">
            <div className="w-16 h-16 bg-[#ccfbf1] rounded-2xl flex items-center justify-center mb-8">
              <Sparkles className="w-8 h-8 text-[#10b981]" fill="currentColor" fillOpacity="0.2" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">The Solution</h3>
            <p className="text-sm text-slate-600 mb-8 leading-relaxed">
              AI that answers questions in seconds
            </p>
            <ul className="space-y-4 w-full">
              {[
                "Detects patterns tools miss",
                "Recommends specific actions",
                "Respects privacy",
                "Delivers clarity instantly"
              ].map((item, i) => (
                <li key={i} className="flex items-center justify-center gap-2 text-sm font-medium text-slate-700">
                  <Check className="w-3.5 h-3.5 text-[#10b981]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
