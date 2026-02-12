
import React, { useState } from 'react';
import { Check } from 'lucide-react';
import FloatingCardAnalysis from './FloatingCardAnalysis';

const tabs = [
  "Org Intelligence", "Ask TeamGrid", "Work Summary", "Team Goals", "Team Management", "Manage Projects"
];

const tabData: Record<string, { title: React.ReactNode, description: string, features: {title: string, desc: string}[] }> = {
  "Org Intelligence": {
    title: <>Organizational intelligence <br /> software.</>,
    description: "Move beyond basic employee time tracking. TeamGrid uses AI powered automatic tracking to reveal patterns and turn time data into actionable productivity insights.",
    features: [
      { title: "Automatic, AI-driven tracking", desc: "Reduce manual work with automatic time tracking software that accurately captures work patterns across teams." },
      { title: "Smart performance and productivity insights", desc: "A time tracking and productivity monitoring tool that surfaces inefficiencies and workload gaps fast." },
      { title: "Built-in attendance intelligence", desc: "AI-led automated attendance tracking and employee attendance monitoring for real-time visibility." },
      { title: "Designed for scale and flexibility", desc: "An AI-powered time tracking software built to support any workflow from small teams to enterprises." }
    ]
  },
  "Ask TeamGrid": {
    title: <>The AI sidekick for <br /> your workforce.</>,
    description: "Query your team's data as naturally as asking a colleague. Get instant answers about resource allocation, burnout risks, and efficiency gains.",
    features: [
      { title: "Natural Language Interface", desc: "Ask 'Who is overloaded this week?' and get data-backed answers immediately." },
      { title: "Historical Context", desc: "The AI understands trends over months, not just days, identifying long-term operational drifts." },
      { title: "Privacy-Preserving Insights", desc: "Get intelligence without seeing individual sensitive browser history or private data." },
      { title: "Predictive Bottlenecks", desc: "Identify projects likely to fail before they actually do based on velocity changes." }
    ]
  },
  "Work Summary": {
    title: <>Auto-generated daily <br /> & weekly summaries.</>,
    description: "Stop writing status reports. Let TeamGrid summarize what actually happened so you can focus on making decisions.",
    features: [
      { title: "Zero-effort Reporting", desc: "AI synthesizes billions of data points into a readable executive summary." },
      { title: "Outcome vs Activity", desc: "See the difference between 'busy work' and 'progress work' automatically categorized." },
      { title: "Client Billing Ready", desc: "Easily export summaries to share with clients as proof of work and progress." },
      { title: "Anomaly Detection", desc: "Get flagged when a day's work deviates significantly from normal patterns." }
    ]
  },
  "Team Goals": {
    title: <>Align every minute <br /> with your objectives.</>,
    description: "Connect daily activities to high-level OKRs. See exactly how much time is spent on your most important initiatives.",
    features: [
      { title: "Strategic Alignment", desc: "Visualize the percentage of time spent on 'Top Priority' projects vs 'Maintenance'." },
      { title: "Focus Scores", desc: "Measure how well your team stays aligned with designated deep-work blocks." },
      { title: "Burnout Prevention", desc: "Track work-life balance signals to ensure goals are met sustainably." },
      { title: "Impact Analysis", desc: "Determine which team behaviors correlate with successful goal completion." }
    ]
  },
  "Team Management": {
    title: <>Manage distributed <br /> teams with clarity.</>,
    description: "Whether remote, hybrid, or in-office, keep everyone in sync without invasive surveillance.",
    features: [
      { title: "Real-time Presence", desc: "See who's active, who's in focus mode, and who's available without asking." },
      { title: "Workload Balancing", desc: "Prevent quiet quitters and burnout victims by distributing tasks fairly based on real capacity." },
      { title: "Mentorship Signals", desc: "Identify which senior members are spending time helping juniors based on collaboration data." },
      { title: "Global Timezone Sync", desc: "Automatically handle distributed teams' schedules and output comparisons." }
    ]
  },
  "Manage Projects": {
    title: <>Data-driven project <br /> management.</>,
    description: "Track the actual time cost of every task. Improve estimates and resource planning with historical reality.",
    features: [
      { title: "Cost Tracking", desc: "Convert time signals directly into project costs and budget burn rates." },
      { title: "Kanban Intelligence", desc: "Sync with Jira, Trello, or Asana to see the time spent between card movements." },
      { title: "Resource Forecasting", desc: "Predict future project timelines based on your team's real historical velocity." },
      { title: "Effort Distribution", desc: "See exactly how much dev time vs design time vs QA time a project consumes." }
    ]
  }
};

const Capabilities: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Org Intelligence");
  const data = tabData[activeTab];

  return (
    <section id="features" className="py-24 bg-white relative overflow-hidden">
      <div className="grid-pattern absolute inset-0 opacity-[0.03]"></div>
      
      <div className="max-w-[1600px] mx-auto relative z-10">
        <div className="text-center mb-16 px-4">
          <span className="px-3 py-1 bg-teal-50 text-teal-600 text-[10px] font-bold rounded-full uppercase tracking-widest mb-4 inline-block border border-teal-100">
            Core Capabilities
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Intelligence That Drives Results
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Move beyond basic metrics. TeamGrid reveals the patterns and opportunities hiding in your team's work data.
          </p>
        </div>

        {/* Horizontal Tab Bar */}
        <div className="w-full overflow-x-auto scrollbar-hide pb-16 touch-pan-x">
          <div className="flex flex-nowrap md:justify-center items-center gap-4 px-[5vw] sm:px-12 w-fit mx-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-4 rounded-xl text-[16px] font-bold transition-all border-2 whitespace-nowrap flex-shrink-0 ${
                  activeTab === tab 
                    ? 'border-[#14b8a6] text-slate-700 bg-white shadow-sm ring-4 ring-teal-50/50' 
                    : 'border-slate-200 text-slate-400 hover:text-slate-600 hover:border-slate-300 bg-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-2 lg:gap-24 items-start px-8">
          <div className="transition-opacity duration-300">
            <h3 className="text-5xl md:text-6xl lg:text-7xl font-black text-black mb-8 tracking-tighter leading-[1.05]">
              {data.title}
            </h3>
            <p className="text-lg text-slate-600 mb-12 leading-relaxed max-w-xl font-medium">
              {data.description}
            </p>

            <div className="space-y-10">
              {data.features.map((feature, i) => (
                <div key={i} className="flex gap-5 group">
                  <div className="flex-shrink-0 mt-0.5">
                    <div className="w-10 h-10 rounded-xl bg-[#e6fcf9] flex items-center justify-center transition-transform group-hover:scale-110">
                      <Check className="w-5 h-5 text-[#14b8a6] stroke-[3px]" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-[19px] font-black text-slate-900 mb-1.5">{feature.title}</h4>
                    <p className="text-slate-500 leading-relaxed text-base font-medium">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* MISSING BUTTON ADDED HERE */}
            <div className="mt-14">
              <button className="bg-[#00d1c1] text-black px-12 py-5 rounded-2xl font-black text-xl hover:brightness-105 transition-all active:scale-95 shadow-xl shadow-[#00d1c1]/25 flex items-center justify-center">
                See it in action
              </button>
            </div>
          </div>

          <div className="mt-16 lg:mt-0 sticky top-32">
            <div className="absolute -inset-4 bg-teal-500/5 rounded-3xl blur-3xl"></div>
            <FloatingCardAnalysis key={activeTab} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
