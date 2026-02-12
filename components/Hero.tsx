
import React from 'react';
import { Play, Clock } from 'lucide-react';
import FloatingCardAI from './FloatingCardAI';

const Hero: React.FC = () => {
  return (
    <section className="bg-white overflow-hidden relative" style={{ padding: '80px' }}>
      <div className="max-w-[1589px] mx-auto">
        <div className="flex flex-col lg:flex-row items-start" style={{ gap: '122px' }}>
          
          {/* Left Content */}
          <div className="flex-1 pt-12">
            <h1 className="text-[72px] font-black text-black leading-[1.05] mb-10 tracking-tight">
              AI Workforce <br />
              <span className="whitespace-nowrap">Intelligence Platform</span> <br />
              That <span className="text-[#14b8a6]">Actually Tells <br />
              You What's Wrong</span>
            </h1>
            
            <p className="text-[20px] text-slate-500 mb-14 max-w-[650px] leading-[1.6] font-normal">
              Move beyond traditional employee monitoring software. Teamgrid is 
              a privacy-first workforce intelligence platform that helps leaders track 
              employee performance, uncover productivity trends, and make better 
              decisions without micromanagement
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 mb-10">
              <button className="flex items-center justify-center gap-3 px-10 py-5 bg-[#00d1c1] text-black rounded-xl font-black text-lg hover:brightness-105 transition-all active:scale-95 shadow-lg shadow-[#00d1c1]/20">
                <Clock className="w-6 h-6 stroke-[3px]" />
                Start Free 30-Day Trial
              </button>
              <button className="flex items-center justify-center gap-4 px-10 py-5 bg-[#333333] text-white rounded-xl font-black text-lg hover:bg-black transition-all active:scale-95">
                <Play className="w-6 h-6 fill-white" />
                See Demo
              </button>
            </div>

            <div className="flex items-center gap-2 text-[15px] text-slate-400 font-medium">
              <span>No credit card required</span>
              <span className="text-slate-300">•</span>
              <span>Full feature access</span>
              <span className="text-slate-300">•</span>
              <span>5-minute setup</span>
            </div>
          </div>

          {/* Right Content - AI Card */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[650px]">
              <FloatingCardAI />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
