
import React from 'react';

interface MetricProps {
  label: string;
  value: string;
  percentage: number;
  color: string;
  isSegmented?: boolean;
}

const ProgressBar: React.FC<MetricProps> = ({ label, value, percentage, color, isSegmented }) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-semibold text-slate-500">{label}</span>
        <span className="text-sm font-bold text-slate-900">{value}</span>
      </div>
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex gap-0.5">
        {isSegmented ? (
          Array.from({ length: 10 }).map((_, i) => (
            <div 
              key={i} 
              className={`h-full flex-1 transition-all duration-500 ${i < percentage / 10 ? color : 'bg-slate-100'}`}
            />
          ))
        ) : (
          <div 
            className={`h-full rounded-full transition-all duration-500 ${color}`} 
            style={{ width: `${percentage}%` }}
          />
        )}
      </div>
    </div>
  );
};

const TeamComparison: React.FC = () => {
  return (
    <section className="py-12 bg-white border-t border-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 bg-[#e6fcf9] text-[#14b8a6] text-[11px] font-extrabold rounded-full uppercase tracking-widest mb-6">
            Team Comparison
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
            Compare Team Members with AI Context
          </h2>
          <p className="text-slate-500 text-lg font-medium">
            Understanding performance gaps to coach better, not micromanage.
          </p>
        </div>

        {/* Comparison Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          
          {/* Sarah Johnson Card */}
          <div className="bg-white border border-slate-100 rounded-[32px] p-10 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-100 border-2 border-slate-50">
                <img src="https://i.pravatar.cc/150?u=sarah" alt="Sarah Johnson" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">Sarah Johnson</h4>
                <p className="text-sm font-medium text-slate-400">Marketing Manager</p>
              </div>
            </div>

            <div className="space-y-2">
              <ProgressBar label="Focus Time" value="4h 30m (75%)" percentage={75} color="bg-[#14b8a6]" />
              <ProgressBar label="Productive Time" value="5h 45m" percentage={85} color="bg-[#14b8a6]" />
              <ProgressBar label="Stuck Signals" value="2 instances" percentage={20} color="bg-[#14b8a6]" isSegmented />
              <ProgressBar label="Repetitive Work" value="1h 15m" percentage={25} color="bg-[#14b8a6]" />
            </div>

            <div className="mt-8 p-6 bg-[#f0f7fb] rounded-2xl border border-[#e2eff7]">
              <div className="text-[11px] font-extrabold text-[#3b82f6] uppercase tracking-wider mb-2">AI Analysis</div>
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                Sarah is highly productive but spent significant time on manual reporting. Recommend automation tools to free up 1+ hour daily for strategic work.
              </p>
            </div>
          </div>

          {/* Mike Chen Card */}
          <div className="bg-white border border-slate-100 rounded-[32px] p-10 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-100 border-2 border-slate-50">
                <img src="https://i.pravatar.cc/150?u=mike" alt="Mike Chen" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">Mike Chen</h4>
                <p className="text-sm font-medium text-slate-400">Marketing Manager</p>
              </div>
            </div>

            <div className="space-y-2">
              <ProgressBar label="Focus Time" value="2h 10m (40%)" percentage={40} color="bg-[#f87171]" />
              <ProgressBar label="Productive Time" value="3h 20m" percentage={55} color="bg-[#fca5a5]" />
              <ProgressBar label="Stuck Signals" value="6 instances" percentage={60} color="bg-[#f87171]" isSegmented />
              <ProgressBar label="Repetitive Work" value="2h 45m" percentage={70} color="bg-[#f87171]" />
            </div>

            <div className="mt-8 p-6 bg-[#fff1f2] rounded-2xl border border-[#ffe4e6]">
              <div className="text-[11px] font-extrabold text-[#f43f5e] uppercase tracking-wider mb-2">AI Analysis</div>
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                Mike faced multiple approval delays and spent excessive time on repetitive Excel work. Recommend workflow optimization and manager check-in to unblock projects.
              </p>
            </div>
          </div>

        </div>

        {/* Team Recommendation Box */}
        <div className="bg-[#e6fcf9] rounded-[24px] p-8 border border-[#cffafe]">
          <h5 className="text-sm font-extrabold text-slate-900 mb-3">Team Recommendation</h5>
          <p className="text-sm text-slate-700 leading-relaxed">
            <span className="font-bold">This is coaching data, not surveillance data.</span> Sarah needs automation support to eliminate manual work, while Mike requires workflow restructuring and may need help unblocking his projects. Both would benefit from streamlined approval processes. TeamGrid helps you support your team, not police them.
          </p>
        </div>

      </div>
    </section>
  );
};

export default TeamComparison;
