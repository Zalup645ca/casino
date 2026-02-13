
import React from 'react';
import { Wallet, Search, Bell, User, LayoutGrid, LogIn, UserPlus } from 'lucide-react';

interface NavbarProps {
  onLogin: () => void;
  onRegister: () => void;
  user: { username: string } | null;
  balance: number;
}

const Navbar: React.FC<NavbarProps> = ({ onLogin, onRegister, user, balance }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-2xl border-b border-white/5 h-16 px-4 md:px-6">
      <div className="max-w-[1920px] h-full mx-auto flex items-center justify-between">
        {/* Left: Branding */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-9 h-9 bg-[#c8102e] rounded-lg flex items-center justify-center red-glow transform group-hover:rotate-12 transition-all duration-500">
              <span className="font-black text-white text-xl">V</span>
            </div>
            <span className="text-2xl font-black tracking-tighter text-white font-heading">
              VORTEX<span className="text-[#c8102e]">.IO</span>
            </span>
          </div>
          
          <button className="hidden lg:flex items-center gap-2 p-2 text-slate-400 hover:text-white transition-colors">
            <LayoutGrid className="w-5 h-5" />
          </button>
        </div>

        {/* Center: Search (Desktop) */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search games, providers..." 
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:border-[#c8102e]/50 outline-none transition-all"
            />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          {user ? (
            <>
              <div className="flex items-center bg-black border border-white/10 rounded-full overflow-hidden">
                <div className="px-4 py-1.5 flex items-center gap-2 border-r border-white/10 cursor-pointer hover:bg-white/5 transition-all">
                  <span className="text-sm font-bold text-white">${balance.toLocaleString()}</span>
                  <img src="https://cryptologos.cc/logos/bitcoin-btc-logo.png" className="w-4 h-4" alt="BTC" />
                </div>
                <button className="px-4 py-1.5 bg-[#c8102e] text-white font-black text-xs hover:bg-[#a50d26] transition-all animate-pulse-red">
                  DEPOSIT
                </button>
              </div>
              
              <div className="flex items-center gap-1">
                <button className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-white/5 transition-all relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-[#c8102e] rounded-full ring-2 ring-black"></span>
                </button>
                <button className="flex items-center p-1 rounded-full border border-white/10 hover:bg-white/5 transition-all ml-2 gap-2 pr-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#222] to-[#111] rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-slate-300" />
                  </div>
                  <span className="text-xs font-bold text-white hidden sm:block">{user.username}</span>
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <button 
                onClick={onLogin}
                className="hidden sm:flex items-center gap-2 px-5 py-2 text-white font-bold text-sm hover:text-[#c8102e] transition-colors"
              >
                <LogIn className="w-4 h-4" /> LOGIN
              </button>
              <button 
                onClick={onRegister}
                className="flex items-center gap-2 px-6 py-2 bg-[#c8102e] text-white font-black text-sm rounded-full hover:scale-105 active:scale-95 transition-all red-glow"
              >
                <UserPlus className="w-4 h-4" /> REGISTER
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
