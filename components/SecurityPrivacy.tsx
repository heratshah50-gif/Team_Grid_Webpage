
import React from 'react';

const securityFeatures = [
  {
    title: 'SOC 2 Type II',
    description: 'Audited security controls and compliance standards',
    color: '#f43f5e',
    bg: 'bg-[#faf5ff]',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-16 h-16">
        <path d="M32 4L12 12V28C12 42 32 56 32 56C32 56 52 42 52 28V12 L32 4Z" stroke="#f43f5e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="26" y="24" width="12" height="10" rx="2" stroke="#f43f5e" strokeWidth="3" />
        <path d="M29 24V20C29 18.3431 30.3431 17 32 17C33.6569 17 35 18.3431 35 20V24" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" />
        <circle cx="48" cy="48" r="6" stroke="#f43f5e" strokeWidth="3" />
        <path d="M48 44V42M48 52V54M54 48H52M44 48H42M52.2 43.8L53.6 42.4M43.8 52.2L42.4 53.6M52.2 52.2L53.6 53.6M43.8 43.8L42.4 42.4" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
    watermark: (
      <svg viewBox="0 0 64 64" fill="none" className="w-48 h-48 opacity-[0.05]">
         <path d="M32 4L12 12V28C12 42 32 56 32 56C32 56 52 42 52 28V12 L32 4Z" fill="#f43f5e"/>
      </svg>
    )
  },
  {
    title: 'GDPR & CCPA Ready',
    description: 'Full privacy compliance with data regulations',
    color: '#f97316',
    bg: 'bg-[#fefaf6]',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-16 h-16">
        <path d="M32 8L12 16V32C12 46 32 60 32 60C32 60 52 46 52 32V16 L32 8Z" stroke="#f97316" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 34L28 40L42 26" stroke="#f97316" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    watermark: (
      <svg viewBox="0 0 64 64" fill="none" className="w-48 h-48 opacity-[0.05]">
        <path d="M32 8L12 16V32C12 46 32 60 32 60C32 60 52 46 52 32V16 L32 8Z" fill="#f97316"/>
      </svg>
    )
  },
  {
    title: 'No Screenshots',
    description: 'Respects employee privacy with signal-based tracking',
    color: '#22c55e',
    bg: 'bg-[#f0fdf4]',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-16 h-16">
        <rect x="12" y="16" width="40" height="32" rx="4" stroke="#22c55e" strokeWidth="4" />
        <circle cx="40" cy="28" r="4" fill="#22c55e" />
        <path d="M12 40L24 32L34 40L42 34L52 42" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="8" y1="8" x2="56" y2="56" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
    watermark: (
      <svg viewBox="0 0 64 64" fill="none" className="w-48 h-48 opacity-[0.05]">
        <rect x="12" y="16" width="40" height="32" rx="4" fill="#22c55e" />
      </svg>
    )
  },
  {
    title: 'Encrypted',
    description: 'End-to-end encryption for all your data',
    color: '#3b82f6',
    bg: 'bg-[#f0f7ff]',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-16 h-16">
        <rect x="16" y="12" width="24" height="40" rx="6" stroke="#3b82f6" strokeWidth="4" />
        <circle cx="24" cy="20" r="2" fill="#3b82f6" />
        <circle cx="32" cy="20" r="2" fill="#3b82f6" />
        <circle cx="24" cy="28" r="2" fill="#3b82f6" />
        <circle cx="32" cy="28" r="2" fill="#3b82f6" />
        <circle cx="24" cy="36" r="2" fill="#3b82f6" />
        <circle cx="32" cy="36" r="2" fill="#3b82f6" />
        <circle cx="24" cy="44" r="2" fill="#3b82f6" />
        <circle cx="32" cy="44" r="2" fill="#3b82f6" />
        <circle cx="48" cy="40" r="8" stroke="#3b82f6" strokeWidth="4" />
        <rect x="44" y="38" width="8" height="6" fill="#3b82f6" />
        <path d="M45 38V35C45 33.3431 46.3431 32 48 32C49.6569 32 51 33.3431 51 35V38" stroke="#3b82f6" strokeWidth="2.5" />
      </svg>
    ),
    watermark: (
      <svg viewBox="0 0 64 64" fill="none" className="w-48 h-48 opacity-[0.05]">
        <rect x="16" y="12" width="24" height="40" rx="6" fill="#3b82f6" />
      </svg>
    )
  }
];

const SecurityPrivacy: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-5 py-2 bg-[#f0fdfa] text-[#14b8a6] text-[11px] font-black rounded-full uppercase tracking-[0.15em] border border-[#ccfbf1] mb-8">
            Security & Privacy
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-black tracking-tight leading-tight">
            Enterprise-Grade Security, <br className="hidden md:block" /> Privacy-First Design
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {securityFeatures.map((feature, i) => (
            <div 
              key={i} 
              className={`${feature.bg} rounded-[48px] p-12 relative overflow-hidden flex flex-col h-[320px] transition-all duration-500 hover:-translate-y-2 hover:shadow-xl`}
            >
              {/* Icon Container */}
              <div className="relative z-10 mb-8">
                {feature.icon}
              </div>

              {/* Text Content */}
              <div className="relative z-10 mt-auto">
                <h4 className="text-[22px] font-black text-black mb-3 tracking-tight">
                  {feature.title}
                </h4>
                <p className="text-[15px] text-slate-600 leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>

              {/* Watermark/Background Decoration */}
              <div className="absolute top-1/2 -right-12 -translate-y-1/2 select-none pointer-events-none">
                {feature.watermark}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecurityPrivacy;
