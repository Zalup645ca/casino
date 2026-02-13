
import React from 'react';
import { Twitter, Instagram, Youtube, MessageSquare, ShieldCheck } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] pt-20 pb-10 px-6 border-t border-white/5">
      <div className="max-w-[1920px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-10 mb-20">
          <div className="col-span-2">
             <div className="flex items-center gap-2 mb-6">
                <div className="w-9 h-9 bg-[#c8102e] rounded-lg flex items-center justify-center red-glow">
                  <span className="font-black text-white text-xl">V</span>
                </div>
                <span className="text-2xl font-black tracking-tighter text-white font-heading uppercase">VORTEX<span className="text-[#c8102e]">.IO</span></span>
              </div>
              <p className="text-slate-500 text-sm mb-8 max-w-sm font-medium leading-relaxed">
                Vortex Casino is the leading destination for high-stakes crypto gambling. 
                Licensed by Curacao eGaming. Experience the power of the vortex.
              </p>
              <div className="flex gap-4">
                {[Twitter, Instagram, Youtube, MessageSquare].map((Icon, i) => (
                  <a key={i} href="#" className="p-3 glass-panel rounded-full text-slate-400 hover:text-[#c8102e] hover:border-[#c8102e]/50 transition-all">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
          </div>

          <div>
            <h4 className="font-black mb-6 text-white text-sm uppercase tracking-widest">Platform</h4>
            <ul className="space-y-4 text-sm font-semibold text-slate-500">
              <li><a href="#" className="hover:text-white transition-colors">Casino</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sports</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Live Casino</a></li>
              <li><a href="#" className="hover:text-white transition-colors">VIP Club</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black mb-6 text-white text-sm uppercase tracking-widest">Services</h4>
            <ul className="space-y-4 text-sm font-semibold text-slate-500">
              <li><a href="#" className="hover:text-white transition-colors">Affiliates</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Promotions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tournaments</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black mb-6 text-white text-sm uppercase tracking-widest">Legal</h4>
            <ul className="space-y-4 text-sm font-semibold text-slate-500">
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Responsible Gaming</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AML Policy</a></li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h4 className="font-black mb-6 text-white text-sm uppercase tracking-widest">Security</h4>
            <div className="flex flex-col gap-4">
               <div className="flex items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/5">
                 <ShieldCheck className="w-5 h-5 text-[#c8102e]" />
                 <span className="text-[10px] font-black text-slate-300">SSL ENCRYPTED</span>
               </div>
               <div className="flex items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/5">
                 <span className="text-[10px] font-black text-slate-300">PROVABLY FAIR</span>
               </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col lg:flex-row items-center justify-between gap-6 text-slate-600 text-[10px] font-black tracking-widest uppercase">
          <div className="flex items-center gap-6">
            <span className="px-2 py-1 border border-slate-800 rounded text-red-700">18+ ONLY</span>
            <span>BE GAMBLE AWARE</span>
          </div>
          <p>© 2026 VORTEX.IO - OPERATED BY VORTEX ENTERTAINMENT N.V.</p>
          <div className="flex items-center gap-4 grayscale opacity-20">
             <img src="https://cryptologos.cc/logos/bitcoin-btc-logo.png" className="h-4" alt="BTC" />
             <img src="https://cryptologos.cc/logos/ethereum-eth-logo.png" className="h-4" alt="ETH" />
             <img src="https://cryptologos.cc/logos/tether-usdt-logo.png" className="h-4" alt="USDT" />
             <img src="https://cryptologos.cc/logos/solana-sol-logo.png" className="h-4" alt="SOL" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
