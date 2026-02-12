
import React from 'react';

const stats = [
  { value: '12M+', label: 'Work Hours Tracked' },
  { value: '35%', label: 'Avg Productivity Boost' },
  { value: '4.9*', label: 'User Rating' },
  { value: '500+', label: 'Active Teams' },
];

const Stats: React.FC = () => {
  return (
    <div className="flex flex-wrap justify-center gap-12 md:gap-24">
      {stats.map((stat, i) => (
        <div key={i} className="text-center">
          <div className="text-4xl font-bold text-slate-900 mb-2 tracking-tight">
            {stat.value}
          </div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Stats;
