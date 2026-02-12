
import React from 'react';

const BrandLogos = [
  {
    name: 'BrandGrid',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="url(#bolt-grad)" stroke="#8b5cf6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="bolt-grad" x1="3" y1="2" x2="21" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#a855f7" />
            <stop offset="1" stopColor="#6366f1" />
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    name: 'Seller 7',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="url(#circle-grad)" />
        <path d="M8 12L11 15L16 9" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="circle-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#818cf8" />
            <stop offset="1" stopColor="#c084fc" />
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    name: 'Ecomsellertool',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="5" width="18" height="14" rx="3" fill="#1e1b4b" />
        <path d="M7 15V11M11 15V9M15 15V12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M6 14L10 10L14 13L20 7" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 7H20V11" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    textColor: 'text-[#2563eb]'
  },
  {
    name: 'CORD4',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="9" stroke="#0ea5e9" strokeWidth="3" />
        <circle cx="12" cy="12" r="4" fill="#0ea5e9" />
        <path d="M12 3V21M3 12H21" stroke="#0ea5e9" strokeWidth="1" strokeOpacity="0.2"/>
      </svg>
    )
  },
  {
    name: 'grow S',
    icon: null,
    customElement: (
      <div className="flex items-center">
        <span className="text-2xl font-black text-slate-800 tracking-tighter">grow</span>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1">
          <path d="M12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" stroke="url(#s-grad)" strokeWidth="3"/>
          <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12" stroke="url(#s-grad)" strokeWidth="3" strokeLinecap="round"/>
          <defs>
            <linearGradient id="s-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2dd4bf" />
              <stop offset="1" stopColor="#818cf8" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    )
  }
];

const TrustLogos: React.FC = () => {
  return (
    <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-12">
      {BrandLogos.map((brand, i) => (
        <div key={i} className="flex items-center gap-3 group cursor-default">
          {brand.customElement ? (
            brand.customElement
          ) : (
            <>
              <div className="flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                {brand.icon}
              </div>
              <span className={`text-2xl font-extrabold tracking-tight ${brand.textColor || 'text-slate-800'}`}>
                {brand.name}
              </span>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default TrustLogos;
