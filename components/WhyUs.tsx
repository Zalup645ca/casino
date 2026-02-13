
import React from 'react';
import { BENEFITS } from '../constants';

const WhyUs: React.FC = () => {
  return (
    <section className="py-24 bg-[#050507]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black font-heading mb-4">THE MOST TRUSTED CRYPTO CASINO</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Stake remains at the forefront of the industry with cutting-edge security, 
            fair play certification, and unmatchable rewards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BENEFITS.map((benefit, idx) => (
            <div key={idx} className="p-8 rounded-3xl glass-card border-white/5 group hover:border-[#00f0ff]/30 transition-all">
              <div className="mb-6 p-4 rounded-2xl bg-white/5 w-fit group-hover:scale-110 transition-transform">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
