
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import TrustLogos from './components/TrustLogos';
import Capabilities from './components/Capabilities';
import TeamComparison from './components/TeamComparison';
import ProblemSolution from './components/ProblemSolution';
import UseCases from './components/UseCases';
import HowItWorks from './components/HowItWorks';
import SecurityPrivacy from './components/SecurityPrivacy';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-24">
        <Hero />
        
        {/* Trusted By Section */}
        <section className="py-12 bg-[#f4fdfd] border-y border-slate-100/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-[#7c8b8b] text-3xl font-medium mb-16 tracking-tight">
              Workforce intelligence trusted by forward-thinking teams worldwide
            </h2>
            <Stats />
            <div className="mt-20">
              <TrustLogos />
            </div>
          </div>
        </section>

        <Capabilities />

        <div id="solutions">
          <ProblemSolution />
          <TeamComparison />
          <UseCases />
        </div>

        <div id="how-it-works">
          <HowItWorks />
        </div>

        <SecurityPrivacy />

        <div id="pricing">
          <Pricing />
        </div>

        <Testimonials />

        <div id="faq">
          <FAQ />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
