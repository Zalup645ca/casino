
import React from 'react';
import { Play, Flame, Shield } from 'lucide-react';

interface HeroProps {
  onPlayNow?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onPlayNow }) => {
  return (
    <section className="relative h-[60vh] md:h-[70vh] flex items-center overflow-hidden mb-12 rounded-[2rem] mx-4 md:mx-0">
      {/* Background Visuals */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1596742572445-d93531c446bd?auto=format&fit=crop&q=80&w=1920" 
          className="w-full h-full object-cover opacity-40 scale-105"
          alt="Casino Background"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20"></div>
      </div>

      <div className="relative z-10 max-w-3xl px-8 md:px-16">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-[#c8102e]/20 border border-[#c8102e]/30 rounded-full">
            <Flame className="w-3.5 h-3.5 text-[#c8102e]" />
            <span className="text-[10px] font-black text-[#c8102e] uppercase tracking-widest">New Release</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
            <Shield className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Provably Fair</span>
          </div>
        </div>

        <h1 className="text-5xl md:text-8xl font-black font-heading leading-[0.85] mb-6 tracking-tighter">
          SPIN INTO THE<br />
          <span className="text-[#c8102e] red-glow-text">VORTEX.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-xl font-medium leading-relaxed">
          The ultimate crypto-casino experience of 2026. 
          High-stakes slots, live dealers, and instant $1M+ withdrawals.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <button 
            onClick={onPlayNow}
            className="px-10 py-4 bg-[#c8102e] text-white font-black rounded-2xl text-lg hover:scale-105 active:scale-95 transition-all red-glow flex items-center gap-2"
          >
            <Play className="w-5 h-5 fill-white" />
            PLAY NOW
          </button>
          <button 
            onClick={onPlayNow}
            className="px-10 py-4 glass-panel border-white/10 text-white font-black rounded-2xl text-lg hover:bg-white/10 transition-all"
          >
            CLAIM $500 BONUS
          </button>
        </div>
      </div>
      
      {/* Decorative Vortex Elements */}
      <div className="absolute right-[-10%] top-[-10%] w-[60%] h-[120%] bg-gradient-to-l from-[#c8102e]/5 to-transparent rounded-full blur-[120px] pointer-events-none"></div>
    </section>
  );
};

export default Hero;
