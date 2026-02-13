
import React from 'react';
import { CRYPTOS } from '../constants';

const CryptoTicker: React.FC = () => {
  return (
    <section className="py-16 border-y border-white/5 overflow-hidden">
      <div className="flex items-center gap-12 animate-[marquee_40s_linear_infinite] whitespace-nowrap">
        {[...CRYPTOS, ...CRYPTOS, ...CRYPTOS].map((crypto, idx) => (
          <div key={idx} className="flex items-center gap-3 opacity-50 hover:opacity-100 transition-opacity cursor-default">
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center font-black text-sm text-black" 
              style={{ backgroundColor: crypto.color }}
            >
              {crypto.symbol[0]}
            </div>
            <span className="text-lg font-bold text-slate-300">{crypto.name}</span>
            <span className="text-slate-600 font-mono text-sm">{crypto.symbol}</span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};

export default CryptoTicker;
