
import React from 'react';
import { Mail, Linkedin, Instagram, Facebook, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full">
      {/* CTA Section (Dark) */}
      <section className="bg-black text-white py-16 text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black mb-4 tracking-tight">Ready to Understand Your Team?</h2>
          <p className="text-slate-400 text-base mb-8 font-medium">
            Join hundreds of teams using TeamGrid to make smarter<br className="hidden md:block" /> decisions and build better workplaces.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
            <button className="bg-[#14b8a6] text-black px-6 py-3 rounded-xl font-black text-sm hover:brightness-110 transition-all w-full sm:w-auto">
              Start Free Trial
            </button>
            <button className="bg-transparent border border-slate-700 text-white px-6 py-3 rounded-xl font-black text-sm hover:bg-white/5 transition-all w-full sm:w-auto">
              Talk to Sales
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <span>No credit card required</span>
            <span className="hidden sm:inline">•</span>
            <span>Full feature access</span>
            <span className="hidden sm:inline">•</span>
            <span>5-minute setup</span>
          </div>
        </div>
      </section>

      {/* Main Footer (Light) */}
      <section className="bg-white pt-12 pb-6">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
            {/* Brand Column */}
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <g transform="translate(50, 50)">
                      <path d="M-5 -35 L5 -35 L8 -15 L-8 -15 Z" fill="#4ade80" transform="rotate(0)" />
                      <path d="M-5 -35 L5 -35 L8 -15 L-8 -15 Z" fill="#f97316" transform="rotate(45)" />
                      <path d="M-5 -35 L5 -35 L8 -15 L-8 -15 Z" fill="#3b82f6" transform="rotate(90)" />
                      <path d="M-5 -35 L5 -35 L8 -15 L-8 -15 Z" fill="#8b5cf6" transform="rotate(135)" />
                      <path d="M-5 -35 L5 -35 L8 -15 L-8 -15 Z" fill="#ef4444" transform="rotate(180)" />
                      <path d="M-5 -35 L5 -35 L8 -15 L-8 -15 Z" fill="#14b8a6" transform="rotate(225)" />
                      <path d="M-5 -35 L5 -35 L8 -15 L-8 -15 Z" fill="#facc15" transform="rotate(270)" />
                      <path d="M-5 -35 L5 -35 L8 -15 L-8 -15 Z" fill="#ec4899" transform="rotate(315)" />
                      <circle cx="0" cy="-38" r="3" fill="#4ade80" />
                      <circle cx="27" cy="-27" r="3" fill="#f97316" />
                      <circle cx="38" cy="0" r="3" fill="#3b82f6" />
                      <circle cx="27" cy="27" r="3" fill="#8b5cf6" />
                      <circle cx="0" cy="38" r="3" fill="#ef4444" />
                      <circle cx="-27" cy="27" r="3" fill="#14b8a6" />
                      <circle cx="-38" cy="0" r="3" fill="#facc15" />
                      <circle cx="-27" cy="-27" r="3" fill="#ec4899" />
                    </g>
                  </svg>
                </div>
                <span className="text-xl font-black text-slate-900 tracking-tight">TeamGrid</span>
              </div>
              <p className="text-[12px] font-medium text-slate-500 leading-snug max-w-[180px]">
                AI-powered team performance intelligence. Know what your team actually does.
              </p>
            </div>

            {/* Links Columns */}
            <div>
              <h5 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-3">Solutions</h5>
              <ul className="space-y-1.5 text-[12px] font-semibold text-slate-600">
                <li><a href="#" className="hover:text-teal-500 transition-colors">Remote Teams</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">Contract Teams</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">Client-Driven Teams</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">Virtual Services</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">BPO & Shared Services</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">Project-Based Teams</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">HR & Staffing Firms</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">Accounting Firms</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">EdTech Teams</a></li>
              </ul>
            </div>

            <div>
              <h5 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-3">Features</h5>
              <ul className="space-y-1.5 text-[12px] font-semibold text-slate-600">
                <li><a href="#" className="hover:text-teal-500 transition-colors">Automatic Time Tracking</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">App & Website Tracking</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">Productivity Scoring</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">AI Work Summaries</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">Team Management</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">Hourly Breakdown</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">Project Tracking</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">Org Intelligence</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">Ask TeamGrid</a></li>
              </ul>
            </div>

            <div>
              <div className="mb-6">
                <h5 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-3">Product</h5>
                <ul className="space-y-1.5 text-[12px] font-semibold text-slate-600">
                  <li><a href="#" className="hover:text-teal-500 transition-colors">Book Demo</a></li>
                  <li><a href="#" className="hover:text-teal-500 transition-colors">Download</a></li>
                  <li><a href="#" className="hover:text-teal-500 transition-colors">Pricing</a></li>
                </ul>
              </div>
              <div>
                <h5 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-3">Company</h5>
                <ul className="space-y-1.5 text-[12px] font-semibold text-slate-600">
                  <li><a href="#" className="hover:text-teal-500 transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-teal-500 transition-colors">Contact</a></li>
                  <li><a href="#" className="hover:text-teal-500 transition-colors">Blog</a></li>
                </ul>
              </div>
            </div>

            <div>
              <h5 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-3">Resources</h5>
              <ul className="space-y-1.5 text-[12px] font-semibold text-slate-600">
                <li><a href="#" className="hover:text-teal-500 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-teal-500 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          {/* Contact Bar */}
          <div className="bg-[#f8fafc] rounded-2xl p-6 mb-6 flex flex-col md:flex-row items-center gap-12 border border-slate-100/50">
            <div className="flex items-center gap-3 text-[13px] font-bold">
              <Mail className="w-4 h-4 text-teal-500" />
              <span className="text-slate-900">Sales:</span>
              <a href="mailto:hello@teamgrid.ai" className="text-slate-500 hover:text-teal-500 underline decoration-slate-300 underline-offset-4 transition-colors">hello@teamgrid.ai</a>
            </div>
            <div className="flex items-center gap-3 text-[13px] font-bold">
              <Mail className="w-4 h-4 text-teal-500" />
              <span className="text-slate-900">Support:</span>
              <a href="mailto:support@teamgrid.ai" className="text-slate-500 hover:text-teal-500 underline decoration-slate-300 underline-offset-4 transition-colors">support@teamgrid.ai</a>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              © 2025 TeamGrid. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors"><Linkedin className="w-4 h-4" /></a>
              <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors"><Youtube className="w-4 h-4" /></a>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
};

export default Footer;
