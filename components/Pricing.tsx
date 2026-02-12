
import React from 'react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    sub: 'For small teams getting started',
    price: '$0',
    priceSub: 'forever',
    features: ['Up to 5 team members', 'Monthly and Daily Reports', 'Team Management and Project Tracking'],
    cta: 'Start Trial',
    popular: false
  },
  {
    name: 'Team',
    sub: 'For growing teams',
    price: '$3',
    priceSub: '/ user / month',
    features: ['Unlimited team members', 'Monthly and Daily Reports', 'Team Management and Project Tracking'],
    cta: 'Get Started',
    popular: false
  },
  {
    name: 'Advanced',
    sub: 'For teams that want AI power',
    price: '$7',
    priceSub: '/ user / month',
    features: ['Everything in Basic', 'Ask TeamGrid', 'Organization Intelligence'],
    cta: 'Get Started',
    popular: true
  },
  {
    name: 'Enterprise',
    sub: 'For large organizations',
    price: 'Custom',
    priceSub: '',
    features: ['All Features', 'Custom integrations', 'Custom Reports'],
    cta: 'Contact Sales',
    popular: false
  }
];

const Pricing: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-1.5 bg-[#f0fdfa] text-teal-500 text-[11px] font-extrabold rounded-full uppercase tracking-widest mb-6">
            Pricing
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Simple, Honest Pricing</h2>
          <p className="text-slate-500 text-lg">Start free. Upgrade when you're ready. No hidden fees, no surprises.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {plans.map((plan, i) => (
            <div key={i} className={`relative flex flex-col p-8 rounded-[32px] border ${plan.popular ? 'border-teal-400 ring-2 ring-teal-100' : 'border-slate-100'} bg-white transition-shadow hover:shadow-xl`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-teal-400 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h4 className="text-xl font-extrabold text-slate-900 mb-1">{plan.name}</h4>
                <p className="text-xs text-slate-400 font-medium mb-6">{plan.sub}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-slate-900">{plan.price}</span>
                  <span className="text-xs text-slate-400 font-bold">{plan.priceSub}</span>
                </div>
              </div>

              <div className="flex-1 mb-10">
                <ul className="space-y-4">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex gap-3 items-start text-xs font-semibold text-slate-600">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <button className={`w-full py-4 rounded-xl font-bold text-sm transition-all ${
                plan.popular 
                  ? 'bg-teal-400 text-white hover:bg-teal-500 shadow-lg shadow-teal-400/20' 
                  : 'bg-white border border-slate-200 text-slate-900 hover:bg-slate-50'
              }`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
