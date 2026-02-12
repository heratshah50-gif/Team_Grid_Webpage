
import React from 'react';
import { AlertTriangle, Sparkles, TrendingDown, Clock, MousePointer2 } from 'lucide-react';
import { AnalysisIssue } from '../types';

const issues: AnalysisIssue[] = [
  {
    priority: 'HIGH',
    title: 'High Priority',
    description: 'Meeting overload detected: Spending 45% more time in meetings compared to team average, reducing deep work time.'
  },
  {
    priority: 'MEDIUM',
    title: 'Medium Priority',
    description: 'Context switching pattern identified: Averaging 18 app switches per hour, 30% above optimal threshold.'
  },
  {
    priority: 'LOW',
    title: 'Low Priority',
    description: 'Late afternoon productivity dip: 25% reduction in output between 3-5 PM.'
  }
];

const FloatingCardAnalysis: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden max-w-lg mx-auto transform hover:rotate-1 transition-transform duration-500">
      <div className="p-4 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 bg-red-400 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
          <div className="w-3 h-3 bg-green-400 rounded-full"></div>
        </div>
        <div className="flex bg-white rounded-lg p-1 border border-slate-200">
          <button className="px-3 py-1 text-[10px] font-bold bg-slate-900 text-white rounded-md">Analysis</button>
          <button className="px-3 py-1 text-[10px] font-bold text-slate-500 rounded-md hover:bg-slate-50">Recs</button>
        </div>
      </div>

      <div className="p-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-100 to-teal-50 flex items-center justify-center text-xl font-bold text-slate-600 border border-indigo-50 shadow-sm">
            SR
          </div>
          <div>
            <h4 className="text-xl font-extrabold text-slate-900 leading-tight">Sarah Rodriguez</h4>
            <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
              <span>Product Manager</span>
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span>Last 7 Days</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-2 text-[10px] font-black text-red-500 uppercase tracking-[0.2em] mb-4">
            <AlertTriangle className="w-3.5 h-3.5" />
            Issues Detected
          </div>

          {issues.map((issue, i) => (
            <div key={i} className="group p-4 bg-slate-50/50 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-md transition-all duration-300">
              <div className={`text-[10px] font-black uppercase tracking-widest mb-2 flex items-center gap-1.5 ${
                issue.priority === 'HIGH' ? 'text-red-500' : 
                issue.priority === 'MEDIUM' ? 'text-orange-500' : 'text-yellow-600'
              }`}>
                <div className={`w-1.5 h-1.5 rounded-full ${
                  issue.priority === 'HIGH' ? 'bg-red-500 animate-pulse' : 
                  issue.priority === 'MEDIUM' ? 'bg-orange-500' : 'bg-yellow-500'
                }`}></div>
                {issue.title}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                {issue.description}
              </p>
            </div>
          ))}

          <div className="pt-4 border-t border-slate-100 mt-8">
            <div className="flex items-center gap-2 text-teal-600 mb-4">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">AI Recommendation</span>
            </div>
            <div className="bg-teal-50 p-4 rounded-2xl border border-teal-100">
              <p className="text-sm text-teal-900 leading-relaxed font-medium">
                Consolidate meetings into Tuesday/Thursday "collaboration days" to free up 12 hours of uninterrupted focus time per week.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloatingCardAnalysis;
