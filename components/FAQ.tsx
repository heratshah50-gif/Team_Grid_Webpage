
import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

const faqData = [
  {
    question: "What is TeamGrid?",
    answer: "TeamGrid is an AI-powered team intelligence platform that analyses real work patterns and productivity signals to generate summaries, insights, and automation recommendations for teams."
  },
  {
    question: "Does TeamGrid invade privacy?",
    answer: "No. TeamGrid is built with a privacy-first philosophy. We don't take screenshots, track keystrokes, or use invasive surveillance. We analyze high-level activity signals to provide coaching insights, not surveillance."
  },
  {
    question: "How does the tracking work?",
    answer: "Our lightweight agent observes active applications and document titles to categorize work types (e.g., 'Deep Work' vs 'Administrative'). This data is aggregated and processed by AI to identify patterns without revealing private details."
  },
  {
    question: "Can I export reports?",
    answer: "Yes, you can export all your team's productivity and intelligence reports in PDF, CSV, and Excel formats for internal review or long-term record keeping."
  },
  {
    question: "Can I cancel or change my subscription anytime?",
    answer: "Absolutely. You can upgrade, downgrade, or cancel your subscription at any time through your dashboard settings. We offer both monthly and annual billing options."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-[#f8fafc]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 bg-[#e6fcf9] text-[#14b8a6] text-[11px] font-extrabold rounded-full uppercase tracking-widest mb-6">
            Got Questions?
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-500 text-lg font-medium">Everything you need to know about how TeamGrid works and the value it delivers.</p>
        </div>

        <div className="space-y-4">
          {faqData.map((item, i) => (
            <div 
              key={i} 
              className={`bg-white rounded-[24px] border transition-all duration-300 ${
                openIndex === i ? 'border-teal-500 shadow-lg' : 'border-slate-100'
              }`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-8 py-6 flex items-center justify-between text-left"
              >
                <span className="text-lg font-bold text-slate-900">{item.question}</span>
                <div className={`p-1 rounded-md transition-colors ${openIndex === i ? 'bg-slate-100' : ''}`}>
                  {openIndex === i ? (
                    <X className="w-5 h-5 text-slate-900" />
                  ) : (
                    <Plus className="w-5 h-5 text-slate-900" />
                  )}
                </div>
              </button>
              
              {openIndex === i && (
                <div className="px-8 pb-8 pt-0">
                  <p className="text-slate-600 leading-relaxed font-medium">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
